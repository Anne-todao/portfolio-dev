import { useRef } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { Float, MeshDistortMaterial, OrbitControls, Sparkles } from "@react-three/drei";
import { useDevicePreferences } from "../hooks/useDevicePreferences";

function CyberCore({ prefersReducedMotion }) {
  const outerRef = useRef();
  const ringRef = useRef();

  useFrame((state, delta) => {
    if (prefersReducedMotion) return;
    const t = state.clock.getElapsedTime();
    if (outerRef.current) {
      outerRef.current.rotation.y += delta * 0.35;
      outerRef.current.rotation.x = Math.sin(t * 0.5) * 0.25;
    }
    if (ringRef.current) {
      ringRef.current.rotation.z -= delta * 0.5;
      ringRef.current.rotation.x = Math.cos(t * 0.4) * 0.45;
    }
  });

  return (
    <Float
      speed={prefersReducedMotion ? 0 : 2.2}
      rotationIntensity={prefersReducedMotion ? 0 : 0.6}
      floatIntensity={prefersReducedMotion ? 0 : 0.9}
    >
      <group>
        {/* Núcleo interno energético */}
        <mesh scale={1.15}>
          <icosahedronGeometry args={[1, 2]} />
          <MeshDistortMaterial
            color="#3b82f6"
            emissive="#7c3aed"
            emissiveIntensity={0.85}
            roughness={0.18}
            metalness={0.85}
            distort={prefersReducedMotion ? 0 : 0.28}
            speed={2}
          />
        </mesh>

        {/* Malha wireframe ciano externa */}
        <mesh ref={outerRef} scale={1.68}>
          <icosahedronGeometry args={[1, 1]} />
          <meshStandardMaterial
            color="#00f0ff"
            emissive="#00f0ff"
            emissiveIntensity={0.65}
            wireframe
          />
        </mesh>

        {/* Anel orbital neon */}
        <mesh ref={ringRef} rotation={[Math.PI / 3, 0, 0]}>
          <torusGeometry args={[2.25, 0.025, 16, 90]} />
          <meshStandardMaterial
            color="#a855f7"
            emissive="#a855f7"
            emissiveIntensity={1.1}
          />
        </mesh>
      </group>
    </Float>
  );
}

export default function HeroCanvas3D() {
  const { isMobile, prefersReducedMotion } = useDevicePreferences();

  return (
    <div style={{ width: "100%", height: "100%", cursor: "grab" }}>
      <Canvas
        dpr={[1, isMobile ? 1.5 : 2]}
        camera={{ position: [0, 0, 5.4], fov: 45 }}
        gl={{ alpha: true, antialias: true }}
      >
        <ambientLight intensity={0.6} />
        <pointLight position={[5, 5, 5]} intensity={2.2} color="#00f0ff" />
        <pointLight position={[-5, -4, 3]} intensity={2} color="#a855f7" />

        <CyberCore prefersReducedMotion={prefersReducedMotion} />

        {!prefersReducedMotion && (
          <Sparkles
            count={isMobile ? 25 : 48}
            scale={5.5}
            size={2.2}
            speed={0.45}
            color="#38bdf8"
          />
        )}

        <OrbitControls enableZoom={false} enablePan={false} autoRotate={false} />
      </Canvas>
    </div>
  );
}