
import React, { useRef, useMemo, useEffect, useState } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { OrbitControls, Sphere, PointMaterial, Points } from '@react-three/drei';
import { EffectComposer, Bloom } from '@react-three/postprocessing';
import * as THREE from 'three';

const MAP_URL = 'https://upload.wikimedia.org/wikipedia/commons/thumb/e/ec/World_map_blank_without_borders.svg/400px-World_map_blank_without_borders.svg.png';

const CITIES = [
  { name: "NY", lat: 40.7, lon: -74 }, { name: "London", lat: 51.5, lon: -0.1 },
  { name: "Tokyo", lat: 35.6, lon: 139 }, { name: "Sao Paulo", lat: -23.5, lon: -46.6 },
  { name: "Paris", lat: 48.8, lon: 2.3 }, { name: "Sydney", lat: -33.8, lon: 151.2 },
  { name: "Dubai", lat: 25.2, lon: 55.2 }, { name: "Berlin", lat: 52.5, lon: 13.4 },
  { name: "Los Angeles", lat: 34.05, lon: -118.24 }, { name: "Moscow", lat: 55.75, lon: 37.61 }
];

const convertCoords = (lat: number, lon: number, radius: number) => {
  const phi = (90 - lat) * (Math.PI / 180);
  const theta = (lon + 180) * (Math.PI / 180);
  return new THREE.Vector3(
    -radius * Math.sin(phi) * Math.cos(theta),
    radius * Math.cos(phi),
    radius * Math.sin(phi) * Math.sin(theta)
  );
};

const SalesFlow = ({ start, end }: { start: any, end: any }) => {
  const meshRef = useRef<THREE.Mesh>(null!);
  const [speed] = useState(() => 0.003 + Math.random() * 0.007);
  const tRef = useRef(Math.random());

  const curve = useMemo(() => {
    const v1 = convertCoords(start.lat, start.lon, 2.5);
    const v2 = convertCoords(end.lat, end.lon, 2.5);
    const mid = v1.clone().lerp(v2, 0.5).normalize().multiplyScalar(3.8);
    return new THREE.QuadraticBezierCurve3(v1, mid, v2);
  }, [start, end]);

  const geometry = useMemo(() => {
    const pts = curve.getPoints(50);
    return new THREE.BufferGeometry().setFromPoints(pts);
  }, [curve]);

  useFrame(() => {
    tRef.current = (tRef.current + speed) % 1;
    if (meshRef.current) {
      const pos = curve.getPoint(tRef.current);
      meshRef.current.position.copy(pos);
    }
  });

  return (
    <group>
      <primitive object={new THREE.Line(geometry)}>
        <lineBasicMaterial color="#FF0000" transparent opacity={0.1} />
      </primitive>
      <mesh ref={meshRef}>
        <sphereGeometry args={[0.04, 12, 12]} />
        <meshBasicMaterial color="#FFFFFF" transparent opacity={1} />
        <pointLight color="#FF0000" intensity={3} distance={2.5} />
      </mesh>
    </group>
  );
};

const GlobeParticles = ({ isMobile }: { isMobile: boolean }) => {
  const globeRef = useRef<THREE.Group>(null!);
  const [positions, setPositions] = useState<Float32Array | null>(null);

  useEffect(() => {
    const img = new Image();
    img.crossOrigin = 'Anonymous';
    img.src = MAP_URL;
    img.onload = () => {
      const canvas = document.createElement('canvas');
      const ctx = canvas.getContext('2d');
      if (!ctx) return;

      canvas.width = 400;
      canvas.height = 200;
      ctx.drawImage(img, 0, 0, 400, 200);
      const mapData = ctx.getImageData(0, 0, 400, 200).data;

      const pts = [];
      const particleCount = isMobile ? 7000 : 15000;
      for (let i = 0; i < particleCount; i++) {
        const phi = Math.acos(-1 + (2 * i) / particleCount);
        const theta = Math.sqrt(particleCount * Math.PI) * phi;

        // Spherical to Image Map UVs
        const u = (theta % (Math.PI * 2)) / (Math.PI * 2);
        const v = phi / Math.PI;

        const px = Math.floor(u * 400);
        const py = Math.floor(v * 200);
        const isLand = mapData[(py * 400 + px) * 4] < 60; // Better island threshold

        if (isLand || Math.random() < 0.02) {
          const r = 2.5;
          pts.push(
            -r * Math.sin(phi) * Math.cos(theta),
            r * Math.cos(phi),
            r * Math.sin(phi) * Math.sin(theta)
          );
        }
      }
      setPositions(new Float32Array(pts));
    };
  }, []);

  const flows = useMemo(() => {
    return Array.from({ length: 15 }).map((_, i) => {
      const start = CITIES[Math.floor(Math.random() * CITIES.length)];
      let end = CITIES[Math.floor(Math.random() * CITIES.length)];
      while (end === start) end = CITIES[Math.floor(Math.random() * CITIES.length)];
      return { start, end };
    });
  }, []);

  useFrame((state) => {
    if (globeRef.current) {
      globeRef.current.rotation.y = state.clock.getElapsedTime() * 0.12;
    }
  });


  return (
    <group ref={globeRef}>
      {positions && (
        <Points positions={positions} stride={3}>
          <PointMaterial
            transparent
            color="#FF0000"
            size={0.035}
            sizeAttenuation={true}
            depthWrite={false}
            blending={THREE.AdditiveBlending}
            opacity={0.8}
          />
        </Points>
      )}

      {flows.map((f, i) => (
        <SalesFlow key={i} start={f.start} end={f.end} />
      ))}

      {/* Halo / Atmosphere */}
      <Sphere args={[2.55, 64, 64]}>
        <meshBasicMaterial color="#FF0000" transparent opacity={0.12} side={THREE.BackSide} />
      </Sphere>

      {/* Outer Glow Sphere */}
      <Sphere args={[2.8, 64, 64]}>
        <meshBasicMaterial color="#FF0000" transparent opacity={0.06} side={THREE.BackSide} />
      </Sphere>
    </group>
  );
};

const ParticleGlobe: React.FC = () => {
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const checkMobile = () => setIsMobile(window.innerWidth < 768);
    checkMobile();
    window.addEventListener('resize', checkMobile);
    return () => window.removeEventListener('resize', checkMobile);
  }, []);

  return (
    <div
      className="w-full h-full min-h-[500px] flex items-center justify-center bg-transparent"
      style={{
        maskImage: 'radial-gradient(circle, black 40%, transparent 80%)',
        WebkitMaskImage: 'radial-gradient(circle, black 40%, transparent 80%)'
      }}
    >
      <Canvas
        dpr={isMobile ? [1, 1] : [1, 1.5]}
        camera={{ position: [0, 0, 8], fov: 40 }}
        gl={{ alpha: true, antialias: !isMobile, powerPreference: "high-performance" }}
      >
        <GlobeParticles isMobile={isMobile} />
        {!isMobile && (
          <EffectComposer enableNormalPass={false}>
            <Bloom
              intensity={2.8}
              luminanceThreshold={0}
              mipmapBlur
              radius={0.8}
            />
          </EffectComposer>
        )}
        <OrbitControls enableZoom={false} autoRotate={false} />
      </Canvas>
    </div>
  );
};

export default ParticleGlobe;
