import { observeSize, type MapData } from './refraction.js'

// One video upload per presented frame, shared by every lens on this video.
// The shader samples the same red/green offsets and scale as feDisplacementMap.
// Use a small drawing buffer and let the existing lens clip its own corners.
const scenes = new WeakMap<HTMLVideoElement, ReturnType<typeof createScene>>()

function createScene(video: HTMLVideoElement) {
  const buffer = document.createElement('canvas')
  if (!video.requestVideoFrameCallback) return
  const gl = buffer.getContext('webgl2', { antialias: false, depth: false })
  if (!gl) return

  const program = gl.createProgram()!
  const compile = (type: number, source: string) => {
    const shader = gl.createShader(type)!
    gl.shaderSource(shader, '#version 300 es\n' + source)
    gl.compileShader(shader)
    gl.attachShader(program, shader)
    gl.deleteShader(shader)
  }
  compile(
    gl.VERTEX_SHADER,
    `
    layout(location = 0) in vec2 p;
    out vec2 uv;
    void main() {
      gl_Position = vec4(p * 2.0 - 1.0, 0.0, 1.0);
      uv = vec2(p.x, 1.0 - p.y);
    }`,
  )
  compile(
    gl.FRAGMENT_SHADER,
    `
    precision highp float;
    uniform sampler2D frame, offsets;
    uniform vec4 crop;
    uniform vec2 scale;
    in vec2 uv;
    out vec4 color;
    void main() {
      vec2 delta = texture(offsets, uv).rg - vec2(128.0 / 255.0);
      vec2 point = crop.xy + crop.zw * (uv + delta * scale);
      // Leave the flat center to the native video, even between GPU frames.
      color = texture(frame, point) * smoothstep(0.0, 0.18, length(delta));
    }`,
  )
  gl.linkProgram(program)
  if (!gl.getProgramParameter(program, gl.LINK_STATUS)) {
    gl.deleteProgram(program)
    return
  }
  gl.useProgram(program)
  const triangle = gl.createBuffer()
  gl.bindBuffer(gl.ARRAY_BUFFER, triangle)
  gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([0, 0, 2, 0, 0, 2]), gl.STATIC_DRAW)
  gl.vertexAttribPointer(0, 2, gl.FLOAT, false, 0, 0)
  gl.enableVertexAttribArray(0)
  gl.uniform1i(gl.getUniformLocation(program, 'offsets'), 1)
  const crop = gl.getUniformLocation(program, 'crop')
  const scale = gl.getUniformLocation(program, 'scale')
  const texture = (unit: number) => {
    const tex = gl.createTexture()!
    gl.activeTexture(unit)
    gl.bindTexture(gl.TEXTURE_2D, tex)
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR)
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE)
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE)
    return tex
  }
  const frame = texture(gl.TEXTURE0)
  const limit = gl.getParameter(gl.MAX_TEXTURE_SIZE)
  const lenses = new Map<
    HTMLCanvasElement,
    { texture: WebGLTexture; strength: number; fallback: () => void }
  >()
  let pending = 0
  let release = 0
  let stopResize: (() => void) | undefined
  let failed = false
  const fail = () => {
    failed = true
    for (const lens of lenses.values()) lens.fallback()
  }
  const draw = () => {
    if (failed || !lenses.size) return
    if (video.readyState < 2 || !video.videoWidth) {
      for (const canvas of lenses.keys())
        canvas.getContext('2d')?.clearRect(0, 0, canvas.width, canvas.height)
      return
    }
    if (video.videoWidth > limit || video.videoHeight > limit) return fail()
    const box = video.getBoundingClientRect()
    if (!box.width || !box.height) return
    // Match the supplied video's centered object-fit: cover.
    const zoom = Math.max(box.width / video.videoWidth, box.height / video.videoHeight)
    const w = video.videoWidth * zoom,
      h = video.videoHeight * zoom
    gl.activeTexture(gl.TEXTURE0)
    try {
      gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, video)
    } catch {
      // A cross-origin or protected video may play but forbid texture access.
      fail()
      return
    }
    gl.activeTexture(gl.TEXTURE1)
    for (const [canvas, lens] of lenses) {
      const view = canvas.getBoundingClientRect()
      if (!view.width || !view.height) continue
      const { width, height } = canvas
      if (buffer.width < width) buffer.width = width
      if (buffer.height < height) buffer.height = height
      gl.viewport(0, 0, width, height)
      gl.bindTexture(gl.TEXTURE_2D, lens.texture)
      gl.uniform4f(
        crop,
        (view.left - box.left + (w - box.width) / 2) / w,
        (view.top - box.top + (h - box.height) / 2) / h,
        view.width / w,
        view.height / h,
      )
      gl.uniform2f(scale, lens.strength / width, lens.strength / height)
      gl.drawArrays(gl.TRIANGLES, 0, 3)
      const ctx = canvas.getContext('2d')!
      ctx.globalCompositeOperation = 'copy'
      ctx.drawImage(buffer, 0, height - buffer.height)
    }
  }
  const next = () => {
    pending = video.requestVideoFrameCallback(() => {
      draw()
      if (!failed) next()
    })
  }
  const events = ['loadeddata', 'seeked', 'pause', 'emptied']
  return (
    canvas: HTMLCanvasElement,
    offsets: HTMLImageElement,
    strength: number,
    fallback: () => void,
  ) => {
    if (failed) return fallback()
    const map = texture(gl.TEXTURE1)
    gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, offsets)
    lenses.set(canvas, { texture: map, strength, fallback })
    cancelAnimationFrame(release)
    if (!stopResize) {
      stopResize = observeSize(video, draw)
      buffer.addEventListener('webglcontextlost', fail)
      events.forEach((name) => video.addEventListener(name, draw))
      next()
    }
    draw()
    return () => {
      gl.deleteTexture(map)
      lenses.delete(canvas)
      if (lenses.size) return
      // A new map can immediately replace the last lens on resize.
      // Keep the shared context for that replacement, then release on idle.
      release = requestAnimationFrame(() => {
        scenes.delete(video)
        stopResize?.()
        video.cancelVideoFrameCallback(pending)
        events.forEach((name) => video.removeEventListener(name, draw))
        buffer.removeEventListener('webglcontextlost', fail)
        gl.deleteTexture(frame)
        gl.deleteBuffer(triangle)
        gl.deleteProgram(program)
        gl.getExtension('WEBGL_lose_context')?.loseContext()
      })
    }
  }
}

export function projectVideo(
  video: HTMLVideoElement,
  canvas: HTMLCanvasElement,
  map: MapData,
  strength: number,
  fallback: () => void,
) {
  if (!canvas.getContext('2d')) return fallback()
  const add = scenes.get(video) ?? createScene(video)
  if (!add) return fallback()
  scenes.set(video, add)
  return add(canvas, map.image, strength, fallback)
}
