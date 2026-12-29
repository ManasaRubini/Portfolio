import { Component, useMemo, useRef } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Float } from '@react-three/drei';
import * as THREE from 'three';

class WebGLErrorBoundary extends Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false };
  }
  static getDerivedStateFromError() {
    return { hasError: true };
  }
  render() {
    if (this.state.hasError) return null;
    return this.props.children;
  }
}

function MistyDawnField({ isDark }) {
  const starsRef = useRef(null);
  const ringARef = useRef(null);
  const ringBRef = useRef(null);

  const positions = useMemo(() => {
    const count = 240;
    const arr = new Float32Array(count * 3);
    for (let i = 0; i < count; i++) {
      arr[i * 3] = (Math.random() - 0.5) * 18;
      arr[i * 3 + 1] = (Math.random() - 0.5) * 11;
      arr[i * 3 + 2] = -1.5 - Math.random() * 5;
    }
    return arr;
  }, []);

  useFrame((state, delta) => {
    const dt = Math.min(delta, 0.05);
    if (starsRef.current) {
      starsRef.current.rotation.y += dt * 0.014;
      starsRef.current.position.x = THREE.MathUtils.lerp(
        starsRef.current.position.x,
        state.pointer.x * 0.35,
        0.025
      );
      starsRef.current.position.y = THREE.MathUtils.lerp(
        starsRef.current.position.y,
        state.pointer.y * 0.25,
        0.025
      );
    }
    if (ringARef.current) {
      ringARef.current.rotation.z += dt * 0.055;
      ringARef.current.rotation.x = 0.68 + state.pointer.y * 0.08;
    }
    if (ringBRef.current) {
      ringBRef.current.rotation.z -= dt * 0.04;
      ringBRef.current.rotation.y = 0.4 + state.pointer.x * 0.09;
    }
  });

  const starColor = isDark ? '#FCDDDD' : '#977894';
  const ringColorA = isDark ? '#DE9D9A' : '#977894';
  const ringColorB = isDark ? '#D3BCCC' : '#DE9D9A';

  return (
    <>
      <points ref={starsRef}>
        <bufferGeometry>
          <bufferAttribute
            attach="attributes-position"
            count={positions.length / 3}
            array={positions}
            itemSize={3}
          />
        </bufferGeometry>
        <pointsMaterial
          size={0.048}
          color={starColor}
          transparent
          opacity={isDark ? 0.68 : 0.34}
          sizeAttenuation
          depthWrite={false}
        />
      </points>

      <group position={[2.25, 0.05, -1.2]}>
        <Float speed={1.1} rotationIntensity={0.14} floatIntensity={0.22}>
          <mesh ref={ringARef}>
            <torusGeometry args={[2.35, 0.008, 12, 128]} />
            <meshBasicMaterial color={ringColorA} transparent opacity={isDark ? 0.32 : 0.22} />
          </mesh>
          <mesh ref={ringBRef}>
            <torusGeometry args={[2.95, 0.005, 12, 128]} />
            <meshBasicMaterial color={ringColorB} transparent opacity={isDark ? 0.2 : 0.16} />
          </mesh>
        </Float>
      </group>
    </>
  );
}

export default function HeroScene3D({ theme }) {
  const isDark = theme === 'dark';

  return (
    <WebGLErrorBoundary>
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 overflow-hidden"
      >
        <Canvas
          dpr={[1, 1.5]}
          camera={{ position: [0, 0, 7.6], fov: 42 }}
          gl={{ antialias: true, alpha: true, powerPreference: 'low-power' }}
        >
          <MistyDawnField isDark={isDark} />
        </Canvas>
      </div>
    </WebGLErrorBoundary>
  );
}
