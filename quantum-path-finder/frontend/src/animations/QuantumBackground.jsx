import { Canvas, useFrame } from '@react-three/fiber';
import { Stars, Float } from '@react-three/drei';
import { useMemo, useRef } from 'react';
import * as THREE from 'three';

function QuantumParticles() {
  const points = useRef();
  const positions = useMemo(() => {
    const arr = new Float32Array(900);
    for (let i = 0; i < 300; i += 1) {
      arr[i * 3] = (Math.random() - 0.5) * 18;
      arr[i * 3 + 1] = (Math.random() - 0.5) * 10;
      arr[i * 3 + 2] = (Math.random() - 0.5) * 12;
    }
    return arr;
  }, []);
  useFrame(({ clock }) => {
    if (points.current) points.current.rotation.y = clock.elapsedTime * 0.06;
  });
  return <points ref={points}><bufferGeometry><bufferAttribute attach="attributes-position" count={300} array={positions} itemSize={3} /></bufferGeometry><pointsMaterial color="#22d3ee" size={0.035} transparent opacity={0.85} /></points>;
}

function GlobeNetwork() {
  const ref = useRef();
  useFrame(({ clock }) => { if (ref.current) ref.current.rotation.y = clock.elapsedTime * 0.25; });
  return <Float speed={1.4} rotationIntensity={0.5} floatIntensity={1.2}><mesh ref={ref} position={[3.2, .3, -2]}><icosahedronGeometry args={[1.1, 2]} /><meshStandardMaterial color="#0ea5e9" wireframe emissive="#312e81" /></mesh></Float>;
}

export default function QuantumBackground() {
  return <div className="fixed inset-0 -z-10 opacity-90"><Canvas camera={{ position: [0, 0, 7], fov: 60 }}><ambientLight intensity={0.5} /><pointLight position={[4, 5, 4]} intensity={1.4} color="#38bdf8" /><Stars radius={70} depth={35} count={2200} factor={3.5} fade speed={1.3} /><QuantumParticles /><GlobeNetwork /><gridHelper args={[24, 40, '#164e63', '#1e1b4b']} position={[0, -3.2, 0]} /></Canvas></div>;
}
