"use client";
import { Suspense, useEffect, useMemo, useRef } from "react";
import * as THREE from "three";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { Environment, Float, RoundedBox } from "@react-three/drei";
import { BRAND } from "../lib/site";

const rr = (g, x, y, w, h, r) => {
  if (g.roundRect) g.roundRect(x, y, w, h, r);
  else g.rect(x, y, w, h);
};

function makeFace(kind) {
  const w = 1024;
  const h = 646;
  const c = document.createElement("canvas");
  c.width = w;
  c.height = h;
  const g = c.getContext("2d");

  g.beginPath();
  rr(g, 0, 0, w, h, 38);
  g.clip();

  const bg = g.createLinearGradient(0, 0, w, h);
  bg.addColorStop(0, "#14498a");
  bg.addColorStop(1, "#06182f");
  g.fillStyle = bg;
  g.fillRect(0, 0, w, h);

  g.strokeStyle = "rgba(201,164,92,0.22)";
  g.lineWidth = 2;
  for (let i = 0; i < 8; i++) {
    g.beginPath();
    g.arc(w * 0.9, h * 0.05, 120 + i * 50, 0, Math.PI * 2);
    g.stroke();
  }

  if (kind === "front") {
    g.fillStyle = "#f7f4ee";
    g.font = "600 64px Georgia, serif";
    g.fillText(BRAND.name, 64, 120);
    g.fillStyle = "#c9a45c";
    g.font = "500 24px Arial, sans-serif";
    g.fillText("DEBIT", 66, 160);

    const chip = g.createLinearGradient(64, 230, 176, 316);
    chip.addColorStop(0, "#e6c987");
    chip.addColorStop(1, "#a8803a");
    g.fillStyle = chip;
    g.beginPath();
    rr(g, 64, 230, 112, 86, 14);
    g.fill();
    g.strokeStyle = "rgba(60,40,10,0.45)";
    g.lineWidth = 2;
    g.beginPath();
    g.moveTo(64, 273);
    g.lineTo(176, 273);
    g.moveTo(120, 230);
    g.lineTo(120, 316);
    g.stroke();

    g.strokeStyle = "#c9a45c";
    g.lineWidth = 6;
    for (let i = 0; i < 3; i++) {
      g.beginPath();
      g.arc(880, 273, 22 + i * 22, -0.9, 0.9);
      g.stroke();
    }

    g.fillStyle = "#f7f4ee";
    g.font = "500 54px 'Courier New', monospace";
    g.fillText("1234  5678  9012  3456", 64, 450);

    g.fillStyle = "rgba(247,244,238,0.65)";
    g.font = "400 22px Arial, sans-serif";
    g.fillText("CARDHOLDER", 64, 534);
    g.fillText("VALID THRU", 600, 534);
    g.fillStyle = "#f7f4ee";
    g.font = "500 34px Arial, sans-serif";
    g.fillText("YOUR NAME", 64, 580);
    g.fillText("12/29", 600, 580);
  } else {
    g.fillStyle = "#050b14";
    g.fillRect(0, 90, w, 100);
    g.fillStyle = "#e8e3d8";
    g.fillRect(64, 260, 640, 70);
    g.fillStyle = "#444";
    g.font = "italic 28px Georgia, serif";
    g.fillText("Authorised signature", 84, 305);
    g.fillStyle = "#ffffff";
    g.fillRect(730, 260, 150, 70);
    g.fillStyle = "#111";
    g.font = "500 34px Arial, sans-serif";
    g.fillText("•••", 770, 306);
    g.fillStyle = "rgba(247,244,238,0.55)";
    g.font = "400 22px Arial, sans-serif";
    g.fillText("Design concept. Not a real card.", 64, 560);
  }
  return c;
}

function toTexture(kind) {
  const t = new THREE.CanvasTexture(makeFace(kind));
  t.colorSpace = THREE.SRGBColorSpace;
  t.anisotropy = 8;
  return t;
}

function Face({ map, z, flip }) {
  return (
    <mesh position={[0, 0, z]} rotation={[0, flip ? Math.PI : 0, 0]}>
      <planeGeometry args={[3.4, 2.14]} />
      <meshStandardMaterial
        map={map}
        emissiveMap={map}
        emissive="#ffffff"
        emissiveIntensity={0.45}
        metalness={0.3}
        roughness={0.35}
        transparent
        polygonOffset
        polygonOffsetFactor={-2}
      />
    </mesh>
  );
}

function Card() {
  const [front, back] = useMemo(() => [toTexture("front"), toTexture("back")], []);
  return (
    <group>
      <RoundedBox args={[3.4, 2.14, 0.06]} radius={0.12} smoothness={6}>
        <meshPhysicalMaterial color="#0b2a52" metalness={0.75} roughness={0.25} clearcoat={1} clearcoatRoughness={0.12} />
      </RoundedBox>
      <Face map={front} z={0.0325} />
      <Face map={back} z={-0.0325} flip />
    </group>
  );
}

function Rig({ children }) {
  const group = useRef();
  const mouse = useRef({ x: 0, y: 0 });
  const { viewport } = useThree();
  const s = Math.min(1, viewport.width / 4.3);

  useEffect(() => {
    const move = (e) => {
      mouse.current.x = (e.clientX / window.innerWidth) * 2 - 1;
      mouse.current.y = (e.clientY / window.innerHeight) * 2 - 1;
    };
    window.addEventListener("pointermove", move);
    return () => window.removeEventListener("pointermove", move);
  }, []);

  useFrame(({ clock }) => {
    const t = clock.elapsedTime;
    const scroll = Math.min(1, window.scrollY / 600);
    const g = group.current;
    const targetY = mouse.current.x * 0.5 + Math.sin(t * 0.6) * 0.25 + scroll * Math.PI * 0.6;
    const targetX = mouse.current.y * 0.25 - 0.1;
    g.rotation.y += (targetY - g.rotation.y) * 0.06;
    g.rotation.x += (targetX - g.rotation.x) * 0.06;
  });

  return (
    <group ref={group} scale={s}>
      {children}
    </group>
  );
}

export default function CardScene() {
  return (
    <Canvas camera={{ position: [0, 0, 6], fov: 40 }} dpr={[1, 1.5]} gl={{ alpha: true }}>
      <ambientLight intensity={0.6} />
      <directionalLight position={[3, 4, 5]} intensity={1.6} color="#ffe3b0" />
      <pointLight position={[-4, -2, 3]} intensity={12} color="#c9a45c" />
      <Suspense fallback={null}>
        <Environment preset="city" />
      </Suspense>
      <Rig>
        <Float speed={1.6} rotationIntensity={0.15} floatIntensity={0.8}>
          <Card />
        </Float>
      </Rig>
    </Canvas>
  );
}