"use client";
import { Canvas, useFrame } from "@react-three/fiber";
import { Html, OrbitControls, Float, Stars } from "@react-three/drei";
import * as THREE from "three";
import { useRef, useState } from "react";
import { useGame } from "../context/ GameContext.js";

export default function Map3D() {
  const [expanded, setExpanded] = useState(false);
  const [musicOn, setMusicOn] = useState(false);
  const audioRef = useRef(null);

  const toggleMusic = () => {
    if (!audioRef.current) return;
    if (musicOn) {
      audioRef.current.pause();
    } else {
      audioRef.current.play();
    }
    setMusicOn(!musicOn);
  };

  return (
    <div
      className={`relative mx-auto mt-6 transition-all duration-500 rounded-2xl shadow-xl overflow-hidden ring-1 ring-white/20 
      ${expanded ? "w-full h-[80vh]" : "w-full h-[55vh] max-w-5xl"}`}
    >
      {/* Hidden audio element */}
      <audio ref={audioRef} loop src="/music.mp3" />

      <Canvas camera={{ position: [0, 15, 25], fov: 45 }}>
        {/* Background */}
        <color attach="background" args={["#ecfdf5"]} />
        <fog attach="fog" args={["#ecfdf5", 40, 100]} />

        {/* Lights */}
        <ambientLight intensity={0.6} />
        <directionalLight position={[20, 25, 10]} intensity={1.3} color="#ffffff" />
        <pointLight position={[0, 20, 0]} intensity={1.2} color="#34d399" />

        {/* Stars for subtle animation */}
        <Stars radius={120} depth={50} count={3000} factor={3} saturation={0} fade speed={1} />

        {/* Ground */}
        <Ground />

        {/* Pathways */}
        <Pathways />

        {/* Buildings */}
        <Buildings />

        {/* Trees + benches */}
        <Decor />

        {/* Camera controls */}
        <OrbitControls enablePan={false} minDistance={15} maxDistance={35} maxPolarAngle={Math.PI / 2.2} />
      </Canvas>

      {/* Expand / Minimize toggle */}
      <button
        onClick={() => setExpanded(!expanded)}
        className="absolute bottom-3 right-3 px-3 py-2 rounded-lg bg-green-500 hover:bg-green-600 text-white text-sm shadow-md"
      >
        {expanded ? "Minimize Map" : "Expand Map"}
      </button>

      {/* 🎵 Music toggle */}
      <button
        onClick={toggleMusic}
        className="absolute bottom-3 left-3 px-3 py-2 rounded-lg bg-blue-500 hover:bg-blue-600 text-white text-sm shadow-md"
      >
        {musicOn ? "Pause Music" : "Play Music"}
      </button>
    </div>
  );
}

function Ground() {
  return (
    <mesh rotation-x={-Math.PI / 2} receiveShadow>
      <planeGeometry args={[100, 80, 1, 1]} />
      <meshStandardMaterial color="#a7f3d0" />
    </mesh>
  );
}

function Pathways() {
  const shape = new THREE.Shape();
  shape.moveTo(-20, -5);
  shape.quadraticCurveTo(0, 0, 20, -5);
  shape.lineTo(20, -7);
  shape.quadraticCurveTo(0, -2, -20, -7);
  const geometry = new THREE.ShapeGeometry(shape);

  return (
    <group>
      <mesh rotation-x={-Math.PI / 2} position={[0, 0.01, 0]} geometry={geometry}>
        <meshStandardMaterial color="#e5e7eb" />
      </mesh>
      <mesh rotation-x={-Math.PI / 2} position={[0, 0.01, -8]}>
        <planeGeometry args={[2, 20]} />
        <meshStandardMaterial color="#e5e7eb" />
      </mesh>
    </group>
  );
}

function Buildings() {
  const { locations, foundSet } = useGame();
  return (
    <group>
      {locations.map((loc, i) => (
        <Building
          key={loc.id}
          idx={i}
          name={loc.name}
          position={loc.position}
          found={foundSet.has(loc.id)}
        />
      ))}
    </group>
  );
}

function Building({ name, position, found, idx }) {
  const ref = useRef();
  useFrame(({ clock }) => {
    if (ref.current) {
      ref.current.position.y = 1 + Math.sin(clock.getElapsedTime() + idx) * 0.05;
    }
  });

  return (
    <Float speed={2} rotationIntensity={0.2} floatIntensity={0.5}>
      <mesh position={position} ref={ref} castShadow>
        <boxGeometry args={[3, 5, 3]} />
        <meshStandardMaterial
          color={found ? "#ffffff" : "#fca5a5"}
          emissive={found ? new THREE.Color("#22c55e") : new THREE.Color("#ef4444")}
          emissiveIntensity={1}
          roughness={0.4}
          metalness={0.2}
        />
        <Label text={name} />
      </mesh>
    </Float>
  );
}

function Label({ text }) {
  return (
    <Html center distanceFactor={10} position={[0, 3.2, 0]}>
      <div className="px-4 py-1 rounded-full bg-white/90 text-black text-xs font-bold shadow whitespace-nowrap">
        {text}
      </div>
    </Html>
  );
}

function Decor() {
  const trees = [
    { pos: [10, 0, -5] },
    { pos: [-12, 0, 8] },
    { pos: [6, 0, 12] },
    { pos: [-8, 0, -10] },
    { pos: [14, 0, 6] },
    { pos: [-15, 0, 4] },
    { pos: [4, 0, -12] },
    { pos: [12, 0, -8] },
    { pos: [18, 0, 10] },
    { pos: [-18, 0, -6] },
  ];
  const benches = [
    { pos: [4, 0, -6] },
    { pos: [-6, 0, 6] },
    { pos: [10, 0, 2] },
    { pos: [-10, 0, -4] },
    { pos: [15, 0, -2] },
  ];
  return (
    <group>
      {trees.map((t, i) => (
        <Tree key={i} position={t.pos} />
      ))}
      {benches.map((b, i) => (
        <Bench key={i} position={b.pos} />
      ))}
    </group>
  );
}

function Tree({ position }) {
  return (
    <group position={position}>
      <mesh position={[0, 0.5, 0]}>
        <cylinderGeometry args={[0.2, 0.2, 1]} />
        <meshStandardMaterial color="#8b5e3c" />
      </mesh>
      <mesh position={[0, 1.5, 0]}>
        <sphereGeometry args={[0.8, 16, 16]} />
        <meshStandardMaterial color="#22c55e" />
      </mesh>
    </group>
  );
}

function Bench({ position }) {
  return (
    <group position={position}>
      <mesh position={[0, 0.2, 0]}>
        <boxGeometry args={[1.5, 0.1, 0.4]} />
        <meshStandardMaterial color="#d1d5db" />
      </mesh>
      <mesh position={[0, 0.05, -0.15]}>
        <boxGeometry args={[1.5, 0.05, 0.05]} />
        <meshStandardMaterial color="#6b7280" />
      </mesh>
      <mesh position={[0, 0.05, 0.15]}>
        <boxGeometry args={[1.5, 0.05, 0.05]} />
        <meshStandardMaterial color="#6b7280" />
      </mesh>
    </group>
  );
}
