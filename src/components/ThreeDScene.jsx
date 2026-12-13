import { Suspense, useEffect, useMemo, useRef } from 'react'
import { Canvas, useFrame, useThree } from '@react-three/fiber'
import { Float, useTexture } from '@react-three/drei'
import * as THREE from 'three'

/* ──────────────────────────────────────────────────────────────────────────
   NOTE ON HONESTY: the supplied material contains photographs only (no 3D
   packaging models). Everything below therefore uses the ORIGINAL pack
   photographs as textured planes with real depth (z-layers, parallax,
   perspective camera, drag-rotation, mirrored floor reflections). No packaging
   is generated or altered.
   ────────────────────────────────────────────────────────────────────────── */

const vert = /* glsl */ `varying vec2 vUv; void main(){ vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position,1.0); }`
const reflFrag = /* glsl */ `uniform sampler2D uMap; uniform float uOpacity; varying vec2 vUv;
void main(){ vec4 c = texture2D(uMap, vUv); float f = 1.0 - smoothstep(0.0, 0.42, vUv.y); gl_FragColor = vec4(c.rgb, c.a * uOpacity * f);
#include <colorspace_fragment>
}`
const sheenFrag = /* glsl */ `uniform sampler2D uMap; uniform float uShift; varying vec2 vUv;
void main(){ float a = texture2D(uMap, vUv).a; float d = abs(vUv.x * 0.8 + vUv.y * 0.35 - uShift); float band = smoothstep(0.2, 0.0, d); gl_FragColor = vec4(vec3(1.0), a * band * 0.4);
#include <colorspace_fragment>
}`

function useTex(url) {
  const t = useTexture(url)
  useMemo(() => {
    t.colorSpace = THREE.SRGBColorSpace
    t.anisotropy = 8
    t.needsUpdate = true
  }, [t])
  return t
}

const mat = (frag, uniforms, extra = {}) =>
  new THREE.ShaderMaterial({ uniforms, vertexShader: vert, fragmentShader: frag, transparent: true, depthWrite: false, ...extra })

/** A shadow blob texture (soft ellipse). */
function useShadowTex() {
  return useMemo(() => {
    const c = document.createElement('canvas'); c.width = c.height = 256
    const g = c.getContext('2d'); const r = g.createRadialGradient(128, 128, 0, 128, 128, 128)
    r.addColorStop(0, 'rgba(0,0,0,0.65)'); r.addColorStop(0.5, 'rgba(0,0,0,0.25)'); r.addColorStop(1, 'rgba(0,0,0,0)')
    g.fillStyle = r; g.fillRect(0, 0, 256, 256)
    const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; return t
  }, [])
}

/* ═════════════════════════════ HERO ═════════════════════════════ */

function HeroItem({ url, h, base: rawBase, rot = 0, depth = 1, delay = 0, reflect = false, float = 1, spin = 0 }) {
  const tex = useTex(url)
  const vw = useThree((s) => s.viewport.width)
  const u = THREE.MathUtils.clamp((rawBase[0] + 0.9) / 5.1, 0, 1)
  // keep the pack cluster in the right ~half of the screen so the headline stays readable
  const base = [vw * (0.04 + 0.4 * u), rawBase[1] * 0.88, rawBase[2]]
  const k0 = Math.min(1, vw / 11)
  h = h * (0.72 + 0.1 * k0)
  const w = h * (tex.image.width / tex.image.height)
  const g = useRef(); const inner = useRef()
  const refl = useMemo(() => mat(reflFrag, { uMap: { value: tex }, uOpacity: { value: 0.26 } }), [tex])
  useFrame((s, dt) => {
    const k = THREE.MathUtils.clamp((s.clock.elapsedTime - delay) / 1.5, 0, 1)
    const e = 1 - Math.pow(1 - k, 4)
    const gr = g.current
    gr.scale.setScalar(Math.max(e, 0.0001))
    const a = Math.min(1, dt * 3)
    gr.position.x += (base[0] + s.pointer.x * 0.28 * depth - gr.position.x) * a
    gr.position.y += (base[1] + s.pointer.y * 0.18 * depth - (1 - e) * 1.6 - gr.position.y) * a
    gr.rotation.y += (s.pointer.x * 0.38 - gr.rotation.y) * a
    gr.rotation.x += (-s.pointer.y * 0.12 - gr.rotation.x) * a
    if (spin) inner.current.rotation.z += dt * spin
  })
  return (
    <group ref={g} position={[base[0], base[1] - 1.6, base[2]]} rotation={[0, 0, rot]}>
      <Float speed={0.9 + float * 0.5} rotationIntensity={0.18 * float} floatIntensity={0.55 * float}>
        <group ref={inner}>
          <mesh>
            <planeGeometry args={[w, h]} />
            <meshBasicMaterial map={tex} transparent alphaTest={0.02} toneMapped={false} />
          </mesh>
          {reflect && (
            <mesh position={[0, -h - 0.02, 0]} scale={[1, -1, 1]} material={refl}>
              <planeGeometry args={[w, h]} />
            </mesh>
          )}
        </group>
      </Float>
    </group>
  )
}

function HeroWorld({ progress }) {
  const world = useRef(); const shadow = useShadowTex()
  const vw = useThree((st) => st.viewport.width)
  useFrame((s, dt) => {
    const p = progress.current
    const a = Math.min(1, dt * 4)
    world.current.position.y += (p * 3.2 - world.current.position.y) * a
    world.current.position.x += (-p * 1.2 - world.current.position.x) * a
    world.current.rotation.y += (p * 0.9 - world.current.rotation.y) * a
    world.current.rotation.z += (-p * 0.25 - world.current.rotation.z) * a
  })
  const P = (n) => `/assets/products/${n}.webp`
  const F = (n) => `/assets/fruit/${n}.webp`
  return (
    <group ref={world}>
      {/* contact shadows on an invisible floor */}
      <mesh position={[vw * 0.24, -2.2, 0.3]} rotation={[-Math.PI / 2.2, 0, 0]}>
        <planeGeometry args={[vw * 0.5, 2]} />
        <meshBasicMaterial map={shadow} transparent opacity={0.55} depthWrite={false} toneMapped={false} />
      </mesh>

      {/* back layer */}
      <HeroItem url={F('mango')} h={0.95} base={[0.1, 1.55, -1.6]} rot={0.3} depth={0.4} delay={0.9} float={1.3} />
      <HeroItem url={F('peach')} h={0.95} base={[4.2, 1.2, -1.2]} rot={-0.4} depth={0.5} delay={1.0} float={1.4} />
      <HeroItem url={F('guava')} h={0.85} base={[-0.9, -1.2, -0.8]} rot={0.2} depth={0.6} delay={1.1} float={1.2} />

      {/* hero products */}
      <HeroItem url={P('loaded1l-pomegranate')} h={3.5} base={[1.95, -0.25, 0.2]} depth={1} delay={0.2} reflect float={0.8} />
      <HeroItem url={P('chunki-mango')} h={3.1} base={[0.55, -0.45, 0.9]} rot={0.05} depth={1.3} delay={0.4} reflect float={1} />
      <HeroItem url={P('fasst-bottle-300ml')} h={3.0} base={[3.45, -0.35, 0.5]} depth={1.1} delay={0.5} reflect float={0.9} />
      <HeroItem url={P('creamia-strawberry')} h={2.3} base={[1.15, 0.0, 1.9]} rot={0.16} depth={1.8} delay={0.7} reflect float={1.1} />
      <HeroItem url={P('t2-orange')} h={2.3} base={[2.95, -0.85, 1.8]} rot={-0.08} depth={1.9} delay={0.8} reflect float={1.1} />
      <HeroItem url={P('fresh-orange')} h={1.9 * 886 / 836} base={[-0.3, -1.05, 2.1]} rot={-0.12} depth={2.1} delay={0.9} reflect float={1.2} />

      {/* foreground fruit */}
      <HeroItem url={F('pomegranate')} h={0.95} base={[1.55, 1.6, 2.5]} rot={0.5} depth={2.6} delay={1.2} float={1.6} spin={0.08} />
      <HeroItem url={F('guava')} h={0.8} base={[3.55, 1.5, 2.2]} rot={-0.3} depth={2.8} delay={1.3} float={1.5} spin={-0.1} />
      <HeroItem url={F('blackcurrant')} h={0.78} base={[2.4, -1.6, 2.9]} rot={0.2} depth={3} delay={1.4} float={1.5} />
      <HeroItem url={F('strawberry')} h={0.62} base={[0.7, -1.55, 2.8]} rot={-0.5} depth={3.2} delay={1.5} float={1.7} spin={0.12} />
    </group>
  )
}

export function HeroScene({ progress, visible, eventSource }) {
  return (
    <Canvas
      className="!absolute inset-0"
      dpr={[1, 1.75]}
      camera={{ position: [0, 0, 9.2], fov: 36 }}
      gl={{ alpha: true, antialias: true, powerPreference: 'high-performance' }}
      frameloop={visible ? 'always' : 'never'}
      eventSource={eventSource}
      eventPrefix="client"
      onCreated={({ gl }) => { gl.setClearColor(0x000000, 0); gl.outputColorSpace = THREE.SRGBColorSpace }}
    >
      <Suspense fallback={null}>
        <HeroWorld progress={progress} />
      </Suspense>
    </Canvas>
  )
}

/* ═════════════════════════════ STUDIO (single product, depth slab) ═════════════════════════════ */

const LAYERS = 26

function Slab({ url, ctl, lightTone }) {
  const tex = useTex(url)
  const aspect = tex.image.width / tex.image.height
  const h = Math.min(3.35, 2.6 / Math.max(aspect, 0.55) + 0.5)
  const w = h * aspect
  const thick = Math.min(Math.max(w * 0.34, 0.25), 0.6)
  const g = useRef(); const sheenMat = useRef(); const shadow = useShadowTex()
  const refl = useMemo(() => mat(reflFrag, { uMap: { value: tex }, uOpacity: { value: 0.24 } }), [tex])
  const sheen = useMemo(() => mat(sheenFrag, { uMap: { value: tex }, uShift: { value: 0.5 } }, { blending: THREE.AdditiveBlending }), [tex])
  const born = useRef(0)
  const layers = useMemo(() => Array.from({ length: LAYERS }, (_, i) => {
    const t = i / (LAYERS - 1)
    const v = 0.3 + 0.38 * (1 - t)
    return { z: -thick * t, color: new THREE.Color(v, v, v) }
  }), [thick])

  useFrame((s, dt) => {
    born.current = Math.min(1, born.current + dt * 1.8)
    const e = 1 - Math.pow(1 - born.current, 3)
    const target = ctl.current.dragging || !ctl.current.auto
      ? ctl.current.rot
      : Math.sin(s.clock.elapsedTime * 0.55) * 0.5 + ctl.current.rot * 0.0
    if (!ctl.current.dragging && ctl.current.auto) ctl.current.rot = target
    const gr = g.current
    gr.rotation.y += (target + s.pointer.x * 0.12 - gr.rotation.y) * Math.min(1, dt * 5)
    gr.rotation.x += (-s.pointer.y * 0.1 - gr.rotation.x) * Math.min(1, dt * 5)
    gr.position.y = Math.sin(s.clock.elapsedTime * 0.9) * 0.06
    gr.scale.setScalar(0.85 + 0.15 * e);
    sheen.uniforms.uShift.value = 0.55 + gr.rotation.y * 0.9
  })

  return (
    <group>
      <mesh position={[0, -h / 2 - 0.12, -thick / 2]} rotation={[-Math.PI / 2, 0, 0]}>
        <planeGeometry args={[w * 2.4, Math.max(w, 1.4) * 1.4]} />
        <meshBasicMaterial map={shadow} transparent opacity={lightTone ? 0.55 : 0.8} depthWrite={false} toneMapped={false} />
      </mesh>
      <group ref={g} position={[0, 0.05, 0]}>
        <group position={[0, 0, thick / 2]}>
          {layers.slice(1).reverse().map((l, i) => (
            <mesh key={i} position={[0, 0, l.z]}>
              <planeGeometry args={[w, h]} />
              <meshBasicMaterial map={tex} color={l.color} alphaTest={0.55} toneMapped={false} side={THREE.DoubleSide} />
            </mesh>
          ))}
          <mesh position={[0, 0, 0]}>
            <planeGeometry args={[w, h]} />
            <meshBasicMaterial map={tex} transparent alphaTest={0.02} toneMapped={false} />
          </mesh>
          <mesh position={[0, 0, 0.004]} material={sheen}>
            <planeGeometry args={[w, h]} />
          </mesh>
          <mesh position={[0, -h - 0.02, 0]} scale={[1, -1, 1]} material={refl}>
            <planeGeometry args={[w, h]} />
          </mesh>
        </group>
      </group>
    </group>
  )
}

export function StudioScene({ url, ctl, lightTone, visible }) {
  return (
    <Canvas
      className="!absolute inset-0 touch-none"
      dpr={[1, 1.75]}
      camera={{ position: [0, 0.2, 7], fov: 34 }}
      gl={{ alpha: true, antialias: true }}
      frameloop={visible ? 'always' : 'never'}
      onCreated={({ gl }) => { gl.setClearColor(0x000000, 0); gl.outputColorSpace = THREE.SRGBColorSpace }}
    >
      <Suspense fallback={null}>
        <Slab key={url} url={url} ctl={ctl} lightTone={lightTone} />
      </Suspense>
    </Canvas>
  )
}

export function useDisposeOnUnmount() { useEffect(() => () => THREE.Cache.clear(), []) }
