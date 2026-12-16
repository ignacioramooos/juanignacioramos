import * as T from 'three'
import { OrbitControls } from 'three/addons/controls/OrbitControls.js'
import { RoomEnvironment } from 'three/addons/environments/RoomEnvironment.js'
import { waterGuide, steps } from './flow.js'
import { machine } from './machine.js'
import { v, texture } from './geometry.js'

const views = {
  all: [[0, 185, 7], [0.63, 0.61, 1], 592, 700],
  condenser: [[-159, 290, 0], [0.8, 0.46, 1], 321, 380],
  board: [[10, 14, 34], [0.08, 1, 0.52], 184, 255],
  cooling: [[0, 184, 0], [0.48, 0.6, 1], 545, 670],
  chambers: [[-159, 80, 0], [-0.84, 1.26, 0.69], 310, 376],
  body: [[0, 82, 0], [0.5, 0.58, 1], 413, 644],
  basin: [[55, 113, 0], [0.4, 1, 0.7], 348, 474],
  power: [[47, 47, 0], [0.45, 0.8, 1], 331, 447],
}

const callouts = [
  ['condenser', 'Condenser', 'Condensador', [-163, 347, 68], [-92, -56], [0, 415, 47]],
  ['basin', 'Solar basin', 'Cubeta solar', [155, 148, -53], [54, -73], [0, 99, 0]],
  ['board', 'Control PCB', 'Placa de control', [43, 30, 76], [-46, 75], [0, 0, 193]],
]

export async function scene(host, onSelect) {
  const renderer = new T.WebGLRenderer({ alpha: true, antialias: true, powerPreference: 'high-performance' })
  const canvas = renderer.domElement
  canvas.className = 'dhsc-canvas'
  canvas.setAttribute(
    'aria-label',
    'Interactive 3D distiller. Drag or use arrow keys to rotate, plus or minus to zoom, double-click to isolate.',
  )
  canvas.tabIndex = 0
  host.prepend(canvas)

  const world = new T.Scene()
  const camera = new T.OrthographicCamera(-1, 1, 1, -1, 1, 6000)
  const env = new T.PMREMGenerator(renderer)
  const room = new RoomEnvironment()
  world.environment = env.fromScene(room, 0.04).texture
  env.dispose()
  room.dispose()
  world.environmentIntensity = 0.78
  renderer.toneMapping = T.ACESFilmicToneMapping
  renderer.toneMappingExposure = 0.96
  renderer.shadowMap.enabled = true
  renderer.shadowMap.type = T.PCFSoftShadowMap

  const light = new T.DirectionalLight(0xfff8e8, 2.22)
  light.position.set(-385, 920, 485)
  light.castShadow = true
  Object.assign(light.shadow.camera, { left: -640, right: 640, top: 780, bottom: -510, near: 20, far: 2100 })
  light.shadow.mapSize.set(2048, 2048)
  light.shadow.normalBias = 0.28
  light.shadow.bias = -0.00032
  world.add(light)

  const rim = new T.DirectionalLight(0xd2e4ff, 2.1)
  rim.position.set(240, 285, -430)
  world.add(rim)

  const root = new T.Group()
  world.add(root)
  const model = await machine(root)
  const water = waterGuide(world, model.plumbing)
  let stage = null
  let isDark = false

  root.traverse((o) => {
    if (o.isMesh && !o.material.transparent) {
      o.castShadow = true
      o.receiveShadow = true
    }
  })

  const planeMat = new T.ShadowMaterial({ color: 0x1e2b3c, opacity: 0.13, depthWrite: false })
  const plane = new T.Mesh(new T.PlaneGeometry(2600, 2600), planeMat)
  plane.rotation.x = -Math.PI / 2
  plane.position.y = -1
  plane.receiveShadow = true
  world.add(plane)

  const blob = new T.Mesh(
    new T.PlaneGeometry(785, 433),
    new T.MeshBasicMaterial({
      transparent: true,
      depthWrite: false,
      map: texture(512, 256, (c) => {
        c.filter = 'blur(17px)'
        c.fillStyle = 'rgba(18,40,56,.29)'
        c.fillRect(113, 56, 286, 144)
      }),
    }),
  )
  blob.rotation.x = -Math.PI / 2
  blob.position.y = -0.8
  world.add(blob)

  const controls = new OrbitControls(camera, canvas)
  controls.enableDamping = true
  controls.dampingFactor = 0.13
  controls.minZoom = 0.34
  controls.maxZoom = 12
  controls.zoomSpeed = 1.1
  controls.autoRotateSpeed = 0.94
  // Retain vertical page scroll and native browser pinch zoom on touch devices (AGENTS.md).
  controls.touches = { ONE: T.TOUCH.ROTATE, TWO: null }
  canvas.style.touchAction = 'pan-y pinch-zoom'

  // Only zoom on wheel when in fullscreen or holding modifier / trackpad pinch (ctrlKey),
  // so vertical page scrolling never gets hijacked over the stage.
  const onWheelCapture = (e) => {
    if (!document.fullscreenElement && !e.ctrlKey && !e.metaKey && !e.altKey) {
      e.stopImmediatePropagation()
    }
  }
  canvas.addEventListener('wheel', onWheelCapture, { capture: true, passive: true })

  const anchors = callouts.map(([id, en]) => {
    const b = document.createElement('button')
    b.type = 'button'
    b.className = 'dhsc-callout'
    b.innerHTML = '<i></i><span>' + en + '</span>'
    b.onclick = () => onSelect(id)
    host.append(b)
    return b
  })

  let w,
    h,
    focus = null,
    amount = 0,
    labels = true,
    dirty = true,
    spin = false,
    active = true
  const hidden = new Set()
  const pos = v(),
    up = v(0, 1, 0),
    spherical = new T.Spherical(),
    offsetVec = v()

  function updateLabels() {
    callouts.forEach(([id, , , xyz, [dx, dy], delta], i) => {
      const el = anchors[i]
      const p = pos.set(...xyz).addScaledVector(v(...delta), amount).project(camera)
      const x = ((1 + p.x) * w) / 2,
        y = ((1 - p.y) * h) / 2
      const off =
        stage != null ||
        focus ||
        !labels ||
        w < 540 ||
        hidden.has(id) ||
        x < 10 ||
        y < 12 ||
        x > w - 10 ||
        y > h - 20 ||
        amount > 0.64
      el.hidden = !!off
      if (off) return
      const dir = x + dx < 108 ? 1 : x + dx > w - 148 ? -1 : Math.sign(dx)
      const rx = dir * Math.abs(dx),
        ry = y + dy < 25 ? -dy : y + dy > h - 35 ? -Math.abs(dy) : dy
      el.style.transform = 'translate(' + x + 'px,' + y + 'px)'
      const line = el.querySelector('i').style
      line.width = Math.hypot(rx, ry) + 'px'
      line.transform = 'rotate(' + Math.atan2(ry, rx) + 'rad)'
      el.querySelector('span').style.transform =
        'translate(' + rx + 'px,' + ry + 'px) translate(' + (dir === 1 ? '0' : '-100%') + ',-50%)'
    })
  }

  function frame() {
    if (!w || !h) return
    const [, , height, width] = views[focus || 'all']
    const pad = w < 610 ? 1.04 : 1
    const vertical = focus === 'condenser' ? 216 : focus === 'body' ? 140 : focus === 'cooling' ? 370 : focus ? 0 : 382
    const span = Math.max(height + vertical * amount, ((width + (focus ? 0 : 110) * amount) * h) / w) * pad
    camera.top = span / 2
    camera.bottom = -span / 2
    camera.left = (-span * w) / h / 2
    camera.right = -camera.left
    camera.updateProjectionMatrix()
    dirty = true
  }

  function home(direction) {
    controls.reset()
    const [target, offset] = views[focus || 'all']
    controls.target.set(...target)
    controls.target.y += rise() * amount
    camera.position.copy(controls.target).addScaledVector(v(...(direction || offset)).normalize(), 1600)
    camera.up.copy(up)
    camera.zoom = 1
    frame()
    controls.update()
    dirty = true
  }

  function rise() {
    return focus === 'condenser' ? 42 : focus === 'body' ? 65 : focus === 'cooling' ? 181 : focus ? 0 : 181
  }

  function refresh() {
    model.update(amount, focus, hidden)
    blob.visible = plane.visible = !focus && amount < 0.8 && !hidden.has('body')
    blob.material.opacity = (1 - amount) * (isDark ? 1.35 : 1)
    planeMat.opacity = isDark ? 0.28 : 0.13
    renderer.shadowMap.needsUpdate = true
    dirty = true
  }

  function zoom(f) {
    camera.zoom = T.MathUtils.clamp(camera.zoom * f, 0.34, 12)
    camera.updateProjectionMatrix()
    dirty = true
  }

  function orbitBy(dTheta, dPhi) {
    offsetVec.copy(camera.position).sub(controls.target)
    spherical.setFromVector3(offsetVec)
    spherical.theta += dTheta
    spherical.phi = T.MathUtils.clamp(spherical.phi + dPhi, 0.1, Math.PI - 0.1)
    offsetVec.setFromSpherical(spherical)
    camera.position.copy(controls.target).add(offsetVec)
    camera.lookAt(controls.target)
    controls.update()
    dirty = true
  }

  const onKeyDown = (e) => {
    if (e.key === 'ArrowLeft') {
      e.preventDefault()
      orbitBy(-0.14, 0)
    } else if (e.key === 'ArrowRight') {
      e.preventDefault()
      orbitBy(0.14, 0)
    } else if (e.key === 'ArrowUp') {
      e.preventDefault()
      orbitBy(0, -0.12)
    } else if (e.key === 'ArrowDown') {
      e.preventDefault()
      orbitBy(0, 0.12)
    } else if (e.key === '+' || e.key === '=') {
      e.preventDefault()
      zoom(1.2)
    } else if (e.key === '-' || e.key === '_') {
      e.preventDefault()
      zoom(1 / 1.2)
    } else if (e.key === 'Home' || e.key === '0') {
      e.preventDefault()
      home()
    }
  }
  canvas.addEventListener('keydown', onKeyDown)

  const observer = new ResizeObserver(() => {
    w = host.clientWidth
    h = host.clientHeight
    if (!w || !h) return
    renderer.setPixelRatio(Math.min(devicePixelRatio, 2))
    renderer.setSize(w, h)
    frame()
  })
  observer.observe(host)

  controls.addEventListener('change', () => (dirty = true))
  controls.addEventListener('start', () => {
    controls.autoRotate = false
  })
  controls.addEventListener('end', () => {
    controls.autoRotate = spin
  })

  let start
  canvas.addEventListener('pointerdown', (e) => (start = [e.clientX, e.clientY]))
  canvas.addEventListener('dblclick', (e) => {
    if (!start || Math.hypot(e.clientX - start[0], e.clientY - start[1]) > 5) return
    const r = canvas.getBoundingClientRect()
    const ray = new T.Raycaster()
    ray.setFromCamera({ x: ((e.clientX - r.left) / w) * 2 - 1, y: 1 - ((e.clientY - r.top) / h) * 2 }, camera)
    const hit = ray.intersectObjects(root.children, true).filter(({ object }) => {
      for (let p = object; p; p = p.parent) if (!p.visible) return false
      return true
    })
    const best = hit.find((a) => !a.object.material.transparent) || hit[0]
    if (!best) return
    let p = best.object
    while (p && !p.userData.id) p = p.parent
    if (p) onSelect(focus ? null : p.userData.id)
  })

  let raf = 0,
    disposed = false
  function draw() {
    if (disposed || !active) return
    controls.update()
    if (stage != null && water.update(performance.now())) dirty = true
    if (dirty && w && h) {
      dirty = false
      renderer.render(world, camera)
      updateLabels()
    }
    raf = requestAnimationFrame(draw)
  }

  renderer.shadowMap.autoUpdate = false
  refresh()
  home()
  draw()

  return {
    home,
    hidden,
    refresh,
    zoom,
    flow(i) {
      stage = i
      water.show(i)
      home(steps[i]?.[3])
    },
    select(id) {
      focus = id
      if (id) hidden.delete(id)
      refresh()
      home()
    },
    explode(t) {
      const y = (t - amount) * rise()
      controls.target.y += y
      camera.position.y += y
      amount = t
      refresh()
      frame()
    },
    spin(yes) {
      spin = yes
      controls.autoRotate = yes
      dirty = true
    },
    labels(yes) {
      labels = yes
      dirty = true
    },
    setLang(es) {
      callouts.forEach(([, en, esLabel], i) => {
        const span = anchors[i]?.querySelector('span')
        if (span) span.textContent = es ? esLabel : en
      })
      canvas.setAttribute(
        'aria-label',
        es
          ? 'Destilador 3D interactivo. Arrastrá o usá las flechas para girar, más o menos para zoom, doble clic para aislar.'
          : 'Interactive 3D distiller. Drag or use arrow keys to rotate, plus or minus to zoom, double-click to isolate.',
      )
      dirty = true
    },
    setDark(dark) {
      isDark = dark
      refresh()
    },
    pause(yes) {
      if (active === !yes) return
      active = !yes
      if (active) {
        dirty = true
        draw()
      }
    },
    dispose() {
      if (disposed) return
      disposed = true
      cancelAnimationFrame(raf)
      canvas.removeEventListener('wheel', onWheelCapture, { capture: true })
      canvas.removeEventListener('keydown', onKeyDown)
      observer.disconnect()
      controls.dispose()
      world.traverse((o) => {
        if (o.geometry) o.geometry.dispose()
        if (o.material) {
          const mats = Array.isArray(o.material) ? o.material : [o.material]
          for (const mat of mats) {
            if (mat.map) mat.map.dispose()
            mat.dispose()
          }
        }
      })
      if (world.environment) world.environment.dispose()
      renderer.dispose()
      canvas.remove()
      anchors.forEach((a) => a.remove())
    },
  }
}
