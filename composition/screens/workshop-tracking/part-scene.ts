// La pièce en volume : un frein avant (disque, plaquettes, étrier) et un balai sur son pare-brise.
// Les cotes sont celles d'une citadine, à l'échelle 1 unité = 100 mm : l'usure montrée est la vraie.
import * as THREE from "three"
import { RoomEnvironment } from "three/examples/jsm/environments/RoomEnvironment.js"

export type Part = "brakes" | "wipers"

const WORN = 0.02
const NEW = 0.12
const PLATE = 0.055
const DISC = { outer: 1.33, inner: 0.74, thickness: 0.22 }

const token = (host: HTMLElement, name: string) =>
  new THREE.Color(getComputedStyle(host).getPropertyValue(name).trim())

/** Un disque tourné : stries fines, et le reflet en éventail qu'elles donnent à la lumière. */
const turnedTexture = () => {
  const size = 2048
  const half = size / 2
  const canvas = document.createElement("canvas")
  canvas.width = canvas.height = size
  const context = canvas.getContext("2d")!
  const fan = context.createConicGradient(0.55, half, half)
  const stops: [number, number][] = [
    [0, 176],
    [0.07, 250],
    [0.13, 205],
    [0.24, 138],
    [0.36, 172],
    [0.5, 182],
    [0.57, 252],
    [0.63, 206],
    [0.74, 132],
    [0.87, 168],
    [1, 176],
  ]
  for (const [at, shade] of stops)
    fan.addColorStop(at, `rgb(${shade - 6} ${shade - 2} ${Math.min(shade + 6, 255)})`)
  context.fillStyle = fan
  context.fillRect(0, 0, size, size)
  let seed = 7
  const random = () => (seed = (seed * 16807) % 2147483647) / 2147483647
  for (let radius = half * 0.5; radius < half; radius += 1.6) {
    const dark = random() > 0.5
    context.strokeStyle = dark
      ? `rgb(30 40 60 / ${random() * 0.13})`
      : `rgb(255 255 255 / ${random() * 0.2})`
    context.lineWidth = 0.6 + random() * 1.6
    context.beginPath()
    context.arc(half, half, radius, 0, Math.PI * 2)
    context.stroke()
  }
  const texture = new THREE.CanvasTexture(canvas)
  texture.colorSpace = THREE.SRGBColorSpace
  texture.anisotropy = 16
  return texture
}

/** L'ombre de contact, douce : la pièce est posée dans la lumière d'un studio. */
const shadowTexture = (color: THREE.Color) => {
  const canvas = document.createElement("canvas")
  canvas.width = canvas.height = 256
  const context = canvas.getContext("2d")!
  const glow = context.createRadialGradient(128, 128, 0, 128, 128, 128)
  const rgb = `${color.r * 255} ${color.g * 255} ${color.b * 255}`
  for (const [at, alpha] of [
    [0, 0.42],
    [0.25, 0.27],
    [0.55, 0.08],
    [1, 0],
  ] as const)
    glow.addColorStop(at, `rgb(${rgb} / ${alpha})`)
  context.fillStyle = glow
  context.fillRect(0, 0, 256, 256)
  return new THREE.CanvasTexture(canvas)
}

/** Un secteur d'anneau aux coins arrondis : la forme d'une plaquette, ou d'une joue d'étrier. */
const sector = (inner: number, outer: number, half: number, round: number) => {
  const shape = new THREE.Shape()
  const at = (radius: number, angle: number) =>
    new THREE.Vector2(Math.sin(angle) * radius, Math.cos(angle) * radius)
  const o = round / outer
  const i = round / inner
  const corner = (control: THREE.Vector2, end: THREE.Vector2) =>
    shape.quadraticCurveTo(control.x, control.y, end.x, end.y)
  const arc = (radius: number, from: number, to: number) => {
    for (let k = 1; k <= 40; k += 1) {
      const point = at(radius, from + ((to - from) * k) / 40)
      shape.lineTo(point.x, point.y)
    }
  }
  const start = at(outer, -half + o)
  shape.moveTo(start.x, start.y)
  arc(outer, -half + o, half - o)
  corner(at(outer, half), at(outer - round, half))
  const down = at(inner + round, half)
  shape.lineTo(down.x, down.y)
  corner(at(inner, half), at(inner, half - i))
  arc(inner, half - i, -half + i)
  corner(at(inner, -half), at(inner + round, -half))
  const upward = at(outer - round, -half)
  shape.lineTo(upward.x, upward.y)
  corner(at(outer, -half), start)
  return shape
}

const extrude = (shape: THREE.Shape, depth: number, bevel = 0.012) => {
  const geometry = new THREE.ExtrudeGeometry(shape, {
    depth: Math.max(depth - bevel * 2, 0.002),
    bevelEnabled: bevel > 0,
    bevelSize: bevel,
    bevelThickness: bevel,
    bevelSegments: 4,
    curveSegments: 72,
  })
  geometry.translate(0, 0, bevel)
  return geometry
}

const mesh = (geometry: THREE.BufferGeometry, material: THREE.Material | THREE.Material[]) => {
  const object = new THREE.Mesh(geometry, material)
  object.castShadow = object.receiveShadow = true
  return object
}

const buildBrake = (blue: THREE.Color) => {
  const group = new THREE.Group()
  const turned = turnedTexture()
  turned.repeat.set(1 / (DISC.outer * 2), 1 / (DISC.outer * 2))
  turned.offset.set(0.5, 0.5)
  // Le reflet est peint : la piste ne tourne pas, seuls le bol, les goujons et les ailettes tournent.
  const polished = new THREE.MeshStandardMaterial({ map: turned, metalness: 0.35, roughness: 0.42 })
  const steel = new THREE.MeshStandardMaterial({ color: "#d3d8e0", metalness: 1, roughness: 0.24 })
  const cast = new THREE.MeshStandardMaterial({
    color: "#a4adbb",
    metalness: 0.9,
    roughness: 0.42,
    side: THREE.DoubleSide,
  })
  const dark = new THREE.MeshStandardMaterial({ color: "#3d4657", metalness: 0.5, roughness: 0.6 })

  // Le disque ventilé : deux pistes, des ailettes entre elles, et le bol au centre.
  const disc = new THREE.Group()
  const track = new THREE.Shape()
  track.absarc(0, 0, DISC.outer, 0, Math.PI * 2, false)
  const hole = new THREE.Path()
  hole.absarc(0, 0, DISC.inner, 0, Math.PI * 2, true)
  track.holes.push(hole)
  const face = extrude(track, 0.075, 0.008)
  const front = mesh(face, [polished, steel])
  front.position.z = DISC.thickness / 2 - 0.075
  const back = mesh(face, [polished, steel])
  back.position.z = -DISC.thickness / 2
  group.add(front, back)
  const vane = new THREE.BoxGeometry(DISC.outer - DISC.inner - 0.03, 0.022, 0.08)
  const vanes = new THREE.InstancedMesh(vane, cast, 44)
  const matrix = new THREE.Matrix4()
  for (let i = 0; i < 44; i += 1) {
    const angle = (i / 44) * Math.PI * 2
    const radius = (DISC.outer + DISC.inner) / 2 - 0.01
    matrix.makeRotationZ(angle)
    matrix.setPosition(Math.cos(angle) * radius, Math.sin(angle) * radius, 0)
    vanes.setMatrixAt(i, matrix)
  }
  disc.add(vanes)
  // Le profil du bol, tourné : la jupe, l'arrondi, la face d'appui, l'alésage.
  const profile = [
    [0.33, 0.36],
    [0.33, 0.44],
    [0.62, 0.44],
    [0.67, 0.425],
    [0.7, 0.38],
    [0.72, 0.1],
    [0.78, 0.06],
  ].map(([x, y]) => new THREE.Vector2(x, y))
  const hat = mesh(new THREE.LatheGeometry(profile, 128), cast)
  hat.rotation.x = Math.PI / 2
  disc.add(hat)
  const hub = mesh(new THREE.CylinderGeometry(0.3, 0.32, 0.34, 64), dark)
  hub.rotation.x = Math.PI / 2
  hub.position.z = 0.36
  const cap = mesh(new THREE.CylinderGeometry(0.19, 0.22, 0.1, 64), steel)
  cap.rotation.x = Math.PI / 2
  cap.position.z = 0.57
  disc.add(hub, cap)
  for (let i = 0; i < 4; i += 1) {
    const angle = (i / 4) * Math.PI * 2 + Math.PI / 4
    const stud = mesh(new THREE.CylinderGeometry(0.052, 0.052, 0.26, 24), steel)
    stud.rotation.x = Math.PI / 2
    stud.position.set(Math.cos(angle) * 0.49, Math.sin(angle) * 0.49, 0.54)
    const seat = mesh(new THREE.CylinderGeometry(0.095, 0.095, 0.05, 6), dark)
    seat.rotation.x = Math.PI / 2
    seat.position.set(Math.cos(angle) * 0.49, Math.sin(angle) * 0.49, 0.46)
    disc.add(stud, seat)
  }
  group.add(disc)

  // Les plaquettes : le support en acier et sa garniture, dont l'épaisseur est la cote réelle.
  const plateGeometry = extrude(sector(0.8, 1.38, 0.45, 0.09), PLATE, 0.012)
  const liningGeometry = extrude(sector(0.84, 1.33, 0.4, 0.06), 1, 0)
  const lining = new THREE.MeshStandardMaterial({
    color: "#7a5240",
    metalness: 0.15,
    roughness: 0.9,
  })
  const plate = new THREE.MeshStandardMaterial({ color: "#39445c", metalness: 0.6, roughness: 0.4 })
  const pad = () => {
    const object = new THREE.Group()
    const support = mesh(plateGeometry, plate)
    const friction = mesh(liningGeometry, lining)
    friction.scale.z = -WORN
    object.add(support, friction)
    group.add(object)
    return { object, friction }
  }
  const outer = pad()
  const inner = pad()
  inner.object.rotation.y = Math.PI

  // L'étrier : deux joues et un pont qui enjambent le disque.
  const paint = new THREE.MeshPhysicalMaterial({
    color: blue,
    metalness: 0.15,
    roughness: 0.32,
    clearcoat: 1,
    clearcoatRoughness: 0.12,
  })
  const caliper = new THREE.Group()
  const cheek = extrude(sector(0.9, 1.52, 0.5, 0.16), 0.2, 0.055)
  const jaw = mesh(cheek, paint)
  jaw.position.z = 0.3
  const body = mesh(cheek, paint)
  body.position.z = -0.5
  const bridge = mesh(extrude(sector(1.42, 1.62, 0.42, 0.07), 1.04, 0.06), paint)
  bridge.position.z = -0.52
  const windowCut = mesh(extrude(sector(1.6, 1.64, 0.15, 0.018), 0.36, 0.01), dark)
  windowCut.position.z = -0.18
  caliper.add(jaw, body, bridge, windowCut)
  for (const angle of [-0.26, 0.26]) {
    const piston = mesh(new THREE.CylinderGeometry(0.13, 0.13, 0.05, 48), cast)
    piston.rotation.x = Math.PI / 2
    piston.position.set(Math.sin(angle) * 1.22, Math.cos(angle) * 1.22, 0.505)
    caliper.add(piston)
  }
  group.add(caliper)

  /** `open` écarte les pièces ; `wear` va de l'usée (0) à la neuve (1). */
  const pose = (open: number, wear: number, spin: number) => {
    const thickness = WORN + (NEW - WORN) * wear
    outer.friction.scale.z = -thickness
    inner.friction.scale.z = -thickness
    const rest = DISC.thickness / 2 + thickness
    outer.object.position.set(0, open * 0.05, rest + open * 0.62)
    inner.object.position.set(0, open * 0.05, -rest - open * 0.5)
    caliper.position.set(0, open * 0.46, 0)
    disc.rotation.z = spin
  }
  /** Le point que l'annonce désigne : le bord de la garniture visible. */
  const anchor = new THREE.Object3D()
  anchor.position.set(Math.sin(0.39) * 1.12, Math.cos(0.39) * 1.12, -0.02)
  // La plaquette du fond est retournée : son bord droit est à gauche de l'écran.
  inner.object.add(anchor)
  return { group, pose, anchor }
}

/** Le ciel dans la vitre : sombre en haut, clair vers le capot. */
const skyTexture = () => {
  const canvas = document.createElement("canvas")
  canvas.width = 4
  canvas.height = 256
  const context = canvas.getContext("2d")!
  const gradient = context.createLinearGradient(0, 0, 0, 256)
  gradient.addColorStop(0, "#23407c")
  gradient.addColorStop(0.45, "#5f8bd6")
  gradient.addColorStop(1, "#c3d8fb")
  context.fillStyle = gradient
  context.fillRect(0, 0, 4, 256)
  const texture = new THREE.CanvasTexture(canvas)
  texture.colorSpace = THREE.SRGBColorSpace
  // Les coordonnées de la vitre sont ses dimensions : 2,6 de haut, centrée sur zéro.
  texture.repeat.set(1, 1 / 2.6)
  texture.offset.set(0, 0.5)
  return texture
}

const buildWiper = () => {
  const group = new THREE.Group()
  const rubber = new THREE.MeshStandardMaterial({
    color: "#1c2230",
    metalness: 0.2,
    roughness: 0.55,
  })
  const metal = new THREE.MeshStandardMaterial({
    color: "#39435a",
    metalness: 0.7,
    roughness: 0.35,
  })
  const glass = new THREE.MeshPhysicalMaterial({
    map: skyTexture(),
    metalness: 0,
    roughness: 0.04,
    transparent: true,
    opacity: 0.92,
    clearcoat: 1,
    side: THREE.DoubleSide,
  })
  const pane = new THREE.Shape()
  pane.moveTo(-1.9, -1.05)
  pane.quadraticCurveTo(0, -1.28, 1.9, -1.05)
  pane.quadraticCurveTo(1.98, -1.02, 1.92, -0.9)
  pane.lineTo(1.52, 0.98)
  pane.quadraticCurveTo(1.48, 1.12, 1.34, 1.14)
  pane.quadraticCurveTo(0, 1.3, -1.34, 1.14)
  pane.quadraticCurveTo(-1.48, 1.12, -1.52, 0.98)
  pane.lineTo(-1.92, -0.9)
  pane.quadraticCurveTo(-1.98, -1.02, -1.9, -1.05)
  const screen = new THREE.Mesh(extrude(pane, 0.05, 0.015), glass)
  // La bande sérigraphiée qui borde un vrai pare-brise.
  const border = pane.clone()
  const hole = new THREE.Path()
  hole.moveTo(-1.76, -0.9)
  hole.quadraticCurveTo(0, -1.1, 1.76, -0.9)
  hole.quadraticCurveTo(1.82, -0.88, 1.78, -0.76)
  hole.lineTo(1.43, 0.9)
  hole.quadraticCurveTo(1.39, 1.03, 1.26, 1.05)
  hole.quadraticCurveTo(0, 1.19, -1.26, 1.05)
  hole.quadraticCurveTo(-1.39, 1.03, -1.43, 0.9)
  hole.lineTo(-1.78, -0.76)
  hole.quadraticCurveTo(-1.82, -0.88, -1.76, -0.9)
  border.holes.push(hole)
  const frit = new THREE.Mesh(new THREE.ShapeGeometry(border, 24), rubber)
  frit.position.z = 0.052
  group.add(screen, frit)

  const pivot = new THREE.Group()
  pivot.position.set(0.35, -1.12, 0.1)
  const arm = mesh(new THREE.BoxGeometry(0.075, 1.05, 0.05), metal)
  arm.position.set(0, 0.52, 0.12)
  const base = mesh(new THREE.CylinderGeometry(0.1, 0.12, 0.14, 40), metal)
  base.rotation.x = Math.PI / 2
  base.position.z = 0.06
  const blade = new THREE.Group()
  blade.position.set(0, 1.04, 0.04)
  blade.add(
    mesh(new THREE.CapsuleGeometry(0.035, 1.75, 8, 20), rubber),
    mesh(new THREE.BoxGeometry(0.12, 0.26, 0.09), metal),
  )
  blade.rotation.z = 0
  pivot.add(arm, base, blade)
  group.add(pivot)

  // Des gouttes : celles que le balai a déjà balayées disparaissent.
  const drop = new THREE.SphereGeometry(1, 14, 10)
  const water = new THREE.MeshPhysicalMaterial({
    color: "#dbe8ff",
    roughness: 0.05,
    metalness: 0,
    clearcoat: 1,
    transparent: true,
    opacity: 0.6,
  })
  const count = 3200
  const drops = new THREE.InstancedMesh(drop, water, count)
  let seed = 11
  const random = () => (seed = (seed * 16807) % 2147483647) / 2147483647
  const list = Array.from({ length: count }, () => {
    const y = -0.95 + random() * 2
    const reach = 1.78 - (y + 1) * 0.2
    const x = (random() * 2 - 1) * reach
    const dx = x - pivot.position.x
    const dy = y - pivot.position.y
    return {
      x,
      y,
      size: 0.004 + random() ** 7 * 0.02,
      stretch: 0.9 + random() ** 3 * 0.9,
      angle: Math.atan2(-dx, dy),
      distance: Math.hypot(dx, dy),
      // Un balai usé laisse deux traînées.
      streak: false,
    }
  }).map((item) => ({
    ...item,
    streak: Math.abs(item.distance - 0.95) < 0.09 || Math.abs(item.distance - 1.5) < 0.06,
  }))
  const matrix = new THREE.Matrix4()
  /** `sweep` : l'angle atteint par le balai, de 1,1 à -1,1. `fresh` : le balai est neuf. */
  const pose = (sweep: number, reached: number, fresh: number) => {
    pivot.rotation.z = sweep
    list.forEach((item, index) => {
      const wiped = item.distance > 0.17 && item.distance < 1.95 && item.angle > reached
      const scale = wiped ? (item.streak ? item.size * (1 - fresh) : 0) : item.size
      matrix.makeScale(scale, scale * item.stretch, scale * 0.5)
      matrix.setPosition(item.x, item.y, 0.055)
      drops.setMatrixAt(index, matrix)
    })
    drops.instanceMatrix.needsUpdate = true
  }
  group.add(drops)
  const anchor = new THREE.Object3D()
  // Sur la traînée du haut : l'annonce ne suit pas le balai, elle montre ce qu'il laisse.
  anchor.position.set(-0.95, -0.37, 0.06)
  group.add(anchor)
  group.scale.setScalar(1.32)
  return { group, pose, anchor }
}

const approach = (value: number, goal: number, rate: number, delta: number) =>
  goal + (value - goal) * Math.exp(-rate * delta)

export const createPartScene = (
  host: HTMLElement,
  canvas: HTMLCanvasElement,
  onAnchor: (x: number, y: number, width: number) => void,
) => {
  const still = window.matchMedia("(prefers-reduced-motion: reduce)").matches
  const renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: true })
  renderer.toneMapping = THREE.NeutralToneMapping
  renderer.toneMappingExposure = 1.05
  renderer.shadowMap.enabled = true
  renderer.shadowMap.type = THREE.PCFShadowMap
  const scene = new THREE.Scene()
  const generator = new THREE.PMREMGenerator(renderer)
  scene.environment = generator.fromScene(new RoomEnvironment(), 0.03).texture
  scene.environmentIntensity = 0.75
  const sun = new THREE.DirectionalLight("#ffffff", 2.1)
  sun.position.set(-3.5, 6, 5)
  sun.castShadow = true
  sun.shadow.mapSize.set(2048, 2048)
  sun.shadow.radius = 9
  sun.shadow.bias = -0.0006
  sun.shadow.normalBias = 0.02
  Object.assign(sun.shadow.camera, { left: -4, right: 4, top: 4, bottom: -4 })
  scene.add(sun)

  const camera = new THREE.PerspectiveCamera(26, 1, 0.1, 60)
  const stage = new THREE.Group()
  scene.add(stage)
  const brake = buildBrake(token(host, "--rt-color-action-primary-surface"))
  const wiper = buildWiper()
  stage.add(brake.group, wiper.group)
  const floor = new THREE.Mesh(
    new THREE.PlaneGeometry(5.6, 2.6),
    new THREE.MeshBasicMaterial({
      map: shadowTexture(token(host, "--rt-color-scene-ambient-on-surface")),
      transparent: true,
      depthWrite: false,
      toneMapped: false,
    }),
  )
  floor.rotation.x = -Math.PI / 2
  floor.position.y = -1.5
  scene.add(floor)

  const goal = { part: "brakes" as Part, brakes: false, wipers: false }
  const now = {
    open: 1,
    hold: 0,
    wear: 0,
    spin: 0,
    speed: 0,
    part: 0,
    sweep: 1.1,
    reached: 1.2,
    fresh: 0,
  }
  let sweepTime = 99
  const view = { yaw: 0, pitch: 0, goalYaw: 0, goalPitch: 0 }
  let shift = { x: 0, y: 0 }
  let width = 1
  let height = 1
  const resize = () => {
    width = host.clientWidth
    height = host.clientHeight
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2))
    renderer.setSize(width, height, false)
    camera.aspect = width / height
    // La pièce se place à droite du texte ; sur un téléphone elle sort un peu du bord, sous le titre.
    const wide = width > 900
    shift = wide ? { x: -width * 0.19, y: -height * 0.055 } : { x: -width * 0.2, y: height * 0.075 }
    camera.position.set(0, 0.9, wide ? 9.7 : 16.5)
    camera.lookAt(0, 0, 0)
    camera.setViewOffset(width, height, shift.x, shift.y, width, height)
  }

  const point = new THREE.Vector3()
  const step = (delta: number, draw = true) => {
    now.part = still
      ? +(goal.part === "wipers")
      : approach(now.part, +(goal.part === "wipers"), 6, delta)
    // D'abord la plaquette neuve prend sa place, puis l'ensemble se referme et le disque tourne.
    now.wear = still ? +goal.brakes : approach(now.wear, +goal.brakes, 7, delta)
    now.hold = goal.brakes ? now.hold + delta : 0
    const close = now.hold > 0.9
    now.open = still ? +!goal.brakes : approach(now.open, close ? 0 : 1, close ? 5 : 6, delta)
    if (goal.brakes && now.open < 0.04 && now.speed === 0 && !still) now.speed = 9
    if (!goal.brakes) now.speed = 0
    now.speed = now.speed > 0.02 ? now.speed * Math.exp(-1.5 * delta) : now.speed && 0.0001
    now.spin -= now.speed * delta
    brake.pose(now.open, now.wear, now.spin)

    sweepTime += delta
    const phase = Math.min(Math.max(sweepTime, 0) / 1.7, 1)
    now.sweep = 1.1 * Math.cos(phase * Math.PI * 2)
    if (phase < 0.5) now.reached = Math.min(now.reached, now.sweep)
    else if (phase < 1 || still) now.reached = -1.1
    now.fresh = goal.wipers ? 1 : 0
    wiper.pose(now.sweep, now.reached, now.fresh)

    view.yaw = approach(view.yaw, view.goalYaw, 9, delta)
    view.pitch = approach(view.pitch, view.goalPitch, 9, delta)
    brake.group.rotation.set(0.12 + view.pitch, 0.78 + view.yaw, 0.42)
    wiper.group.rotation.set(-0.3 + view.pitch, -0.34 + view.yaw, 0)
    brake.group.position.x = -now.part * 9
    // Cadré serré : le pare-brise sort de l'écran, on regarde le balai et ce qu'il laisse.
    wiper.group.position.set(0.75 + (1 - now.part) * 9, -0.1, 0)
    brake.group.visible = now.part < 0.98
    wiper.group.visible = now.part > 0.02

    const anchor = goal.part === "wipers" ? wiper.anchor : brake.anchor
    scene.updateMatrixWorld()
    anchor.getWorldPosition(point).project(camera)
    onAnchor(((point.x + 1) / 2) * width, ((1 - point.y) / 2) * height, width)
    if (draw) renderer.render(scene, camera)
  }

  let frame = 0
  let last = performance.now()
  const loop = (time: number) => {
    step(Math.min((time - last) / 1000, 0.05))
    last = time
    frame = requestAnimationFrame(loop)
  }
  let grab: { x: number; y: number; yaw: number; pitch: number } | undefined
  const down = (event: PointerEvent) => {
    grab = { x: event.clientX, y: event.clientY, yaw: view.goalYaw, pitch: view.goalPitch }
    canvas.setPointerCapture(event.pointerId)
  }
  const move = (event: PointerEvent) => {
    if (!grab) return
    view.goalYaw = grab.yaw + (event.clientX - grab.x) * 0.008
    view.goalPitch = Math.max(-0.5, Math.min(0.7, grab.pitch + (event.clientY - grab.y) * 0.005))
  }
  const up = () => {
    grab = undefined
    // La pièce revient à son meilleur angle.
    view.goalYaw = view.goalPitch = 0
  }
  canvas.addEventListener("pointerdown", down)
  canvas.addEventListener("pointermove", move)
  canvas.addEventListener("pointerup", up)
  canvas.addEventListener("pointercancel", up)
  const observer = new ResizeObserver(resize)
  observer.observe(host)
  resize()
  // `?film` : l'image n'avance que sur demande, pour filmer ou contrôler la scène sans hasard.
  const film = new URLSearchParams(window.location.search).has("film")
  if (film)
    Object.assign(window, {
      advance: (milliseconds: number) => {
        for (let t = 0; t < milliseconds; t += 1000 / 60)
          step(1 / 60, t + 1000 / 60 >= milliseconds)
      },
    })
  else frame = requestAnimationFrame(loop)

  return {
    show: (part: Part) => {
      if (part === goal.part) return
      goal.part = part
      // Le balai passe une fois : on voit les traces qu'il laisse, ou qu'il ne laisse plus.
      if (part === "wipers") {
        now.reached = 1.2
        sweepTime = -0.35
      }
    },
    fit: (part: Part, value: boolean) => {
      goal[part] = value
      if (part === "wipers") {
        now.reached = 1.2
        sweepTime = 0
      }
    },
    destroy: () => {
      cancelAnimationFrame(frame)
      observer.disconnect()
      generator.dispose()
      renderer.dispose()
    },
  }
}
