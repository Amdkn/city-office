import React, { useMemo, useRef } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { OrbitControls, Text } from "@react-three/drei";
import * as THREE from "three";
import { AgentTelemetryEvent } from "./types.js";

// 1. COEUR CENTRAL CUBEFARM (Rayon 24 unites) : Parcelles A0 Amadeus, Memoire & 8 Domaines
const CubeFarmCore: React.FC<{ radius: number }> = ({ radius }) => {
  const meshRef = useRef<THREE.Group>(null);

  useFrame((_, delta) => {
    if (meshRef.current) {
      meshRef.current.rotation.y += delta * 0.05;
    }
  });

  const domains = useMemo(() => [
    { name: "LD01 OMK Office", color: "#10b981", angle: 0 },
    { name: "LD02 Concordia", color: "#3b82f6", angle: 45 },
    { name: "LD03 Sante/Bio", color: "#ec4899", angle: 90 },
    { name: "LD04 Sommeil/REM", color: "#8b5cf6", angle: 135 },
    { name: "LD05 Savoir", color: "#f59e0b", angle: 180 },
    { name: "LD06 Reseau", color: "#06b6d4", angle: 225 },
    { name: "LD07 Finance", color: "#84cc16", angle: 270 },
    { name: "LD08 Spirituel", color: "#f97316", angle: 315 },
  ], []);

  return (
    <group ref={meshRef}>
      {/* Socle central Voxel */}
      <mesh position={[0, -0.5, 0]}>
        <cylinderGeometry args={[radius, radius, 1, 32]} />
        <meshStandardMaterial color="#1e293b" roughness={0.8} />
      </mesh>

      {/* Monolithe A0 Amadeus au centre */}
      <mesh position={[0, 4, 0]}>
        <boxGeometry args={[4, 8, 4]} />
        <meshStandardMaterial color="#38bdf8" emissive="#0284c7" emissiveIntensity={0.6} />
      </mesh>
      <Text position={[0, 9.5, 0]} fontSize={1.2} color="#ffffff" anchorX="center" anchorY="middle">
        A0 AMADEUS (7D)
      </Text>

      {/* 8 Parcelles de Vie reparties en corolle */}
      {domains.map((d, i) => {
        const rad = (d.angle * Math.PI) / 180;
        const x = Math.cos(rad) * 14;
        const z = Math.sin(rad) * 14;
        return (
          <group key={i} position={[x, 1, z]}>
            <mesh>
              <boxGeometry args={[4.5, 2, 4.5]} />
              <meshStandardMaterial color={d.color} roughness={0.4} />
            </mesh>
            <Text position={[0, 2, 0]} fontSize={0.6} color="#ffffff" anchorX="center" anchorY="middle">
              {d.name}
            </Text>
          </group>
        );
      })}
    </group>
  );
};

// 2. BOUCLE ROUTIERE & FLUX AGENT-OFFICE (Rayon 28 a 38 unites)
const RoadRingSystem: React.FC<{ innerRadius: number; outerRadius: number; lanes: number }> = ({
  innerRadius,
  outerRadius,
}) => {
  const avgRadius = (innerRadius + outerRadius) / 2;
  const width = outerRadius - innerRadius;

  return (
    <group name="RingRoad">
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.05, 0]}>
        <ringGeometry args={[innerRadius, outerRadius, 64]} />
        <meshStandardMaterial color="#0f172a" roughness={0.9} />
      </mesh>
      {/* Ligne mediane fluorescente */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.08, 0]}>
        <ringGeometry args={[avgRadius - 0.2, avgRadius + 0.2, 64]} />
        <meshBasicMaterial color="#fbbf24" />
      </mesh>
    </group>
  );
};

// Véhicules Agent-Office en circulation continue
const TrafficVehicles: React.FC<{ radius: number; activeEvents: AgentTelemetryEvent[] }> = ({
  radius,
  activeEvents,
}) => {
  const carsRef = useRef<THREE.Group>(null);

  useFrame((_, delta) => {
    if (carsRef.current) {
      carsRef.current.rotation.y += delta * 0.2;
    }
  });

  const vehicles = useMemo(() => {
    return Array.from({ length: 12 }).map((_, i) => {
      const angle = (i / 12) * Math.PI * 2;
      return {
        id: `veh_${i}`,
        angle,
        color: i % 2 === 0 ? "#38bdf8" : "#ec4899",
      };
    });
  }, []);

  return (
    <group ref={carsRef}>
      {vehicles.map((v) => {
        const x = Math.cos(v.angle) * radius;
        const z = Math.sin(v.angle) * radius;
        return (
          <group key={v.id} position={[x, 0.6, z]} rotation={[0, -v.angle + Math.PI / 2, 0]}>
            <mesh>
              <boxGeometry args={[1.6, 0.8, 3.2]} />
              <meshStandardMaterial color={v.color} roughness={0.3} metalness={0.7} />
            </mesh>
            {/* Phares */}
            <mesh position={[0.5, 0.1, 1.6]}>
              <sphereGeometry args={[0.15, 8, 8]} />
              <meshBasicMaterial color="#ffffff" />
            </mesh>
            <mesh position={[-0.5, 0.1, 1.6]}>
              <sphereGeometry args={[0.15, 8, 8]} />
              <meshBasicMaterial color="#ffffff" />
            </mesh>
          </group>
        );
      })}
    </group>
  );
};

// 3. COURONNE URBAINE & DISTRICTS PERIPHERIQUES (FKB00 a FKB07 au-dela du rayon 44)
const CityBuildings: React.FC<{ innerRadius: number; outerRadius: number }> = ({
  innerRadius,
}) => {
  const districts = useMemo(() => [
    { id: "FKB00", name: "FKB00 Runtime (Automaton)", height: 16, color: "#6366f1", angle: 0 },
    { id: "FKB01", name: "FKB01 Inference (LFM3/Needle)", height: 22, color: "#06b6d4", angle: 51 },
    { id: "FKB02", name: "FKB02 Memory Gateway", height: 26, color: "#8b5cf6", angle: 102 },
    { id: "FKB03", name: "FKB03 3D Worlds", height: 18, color: "#ec4899", angle: 154 },
    { id: "FKB04", name: "FKB04 Tools Anything", height: 14, color: "#f59e0b", angle: 205 },
    { id: "FKB06", name: "FKB06 Video SaaS", height: 20, color: "#ef4444", angle: 257 },
    { id: "FKB07", name: "FKB07 Money Maker B2B", height: 28, color: "#10b981", angle: 308 },
  ], []);

  return (
    <group name="PeripheralDistricts">
      {districts.map((b) => {
        const rad = (b.angle * Math.PI) / 180;
        const dist = innerRadius + 14;
        const x = Math.cos(rad) * dist;
        const z = Math.sin(rad) * dist;
        return (
          <group key={b.id} position={[x, b.height / 2, z]}>
            <mesh>
              <boxGeometry args={[10, b.height, 10]} />
              <meshStandardMaterial color={b.color} roughness={0.2} metalness={0.5} />
            </mesh>
            <Text
              position={[0, b.height / 2 + 2, 0]}
              fontSize={1.2}
              color="#ffffff"
              anchorX="center"
              anchorY="middle"
            >
              {b.name}
            </Text>
          </group>
        );
      })}
    </group>
  );
};

export const CityOfficeWorld: React.FC<{ events?: AgentTelemetryEvent[] }> = ({
  events = [],
}) => {
  const roadConfig = useMemo(() => ({ innerRadius: 28, outerRadius: 38, lanes: 4 }), []);

  return (
    <div style={{ width: "100vw", height: "100vh", position: "relative" }}>
      {/* HUD de Contrôle V5 */}
      <div
        style={{
          position: "absolute",
          top: 20,
          left: 20,
          zIndex: 10,
          color: "#ffffff",
          background: "rgba(15, 23, 42, 0.85)",
          padding: "16px 24px",
          borderRadius: "12px",
          backdropFilter: "blur(8px)",
          border: "1px solid rgba(255, 255, 255, 0.1)",
        }}
      >
        <h2 style={{ margin: "0 0 6px 0", fontSize: "18px", color: "#38bdf8" }}>
          A'SPACE OS V5 — CITY OFFICE
        </h2>
        <div style={{ fontSize: "13px", color: "#94a3b8" }}>
          Fusion : <strong>CubeFarm</strong> (Sanctuaire Central) × <strong>Agent-Office</strong> (Périphérie)
        </div>
        <div style={{ marginTop: "10px", fontSize: "12px", color: "#10b981" }}>
          ● Serendipity Fractal : Couches 0L à 20L montables à la volée
        </div>
      </div>

      <Canvas camera={{ position: [0, 75, 95], fov: 45 }} shadows>
        <ambientLight intensity={0.7} />
        <directionalLight position={[50, 90, 50]} intensity={1.4} castShadow />

        {/* 1. COEUR CENTRAL : CubeFarm au centre de la route [0, 0, 0] */}
        <group position={[0, 0, 0]} name="CubeFarm_Central_Sanctuary">
          <CubeFarmCore radius={24} />
        </group>

        {/* 2. BOUCLE ROUTIERE & VEHICULES AGENT-OFFICE : Flux MCP & Pipeline */}
        <group position={[0, 0, 0]} name="AgentOffice_RingRoad">
          <RoadRingSystem {...roadConfig} />
          <TrafficVehicles radius={33} activeEvents={events} />
        </group>

        {/* 3. COURONNE URBAINE : Bâtiments des pôles FKB00..FKB07 au-delà du rayon 44 */}
        <group position={[0, 0, 0]} name="CityOffice_Peripheral_Districts">
          <CityBuildings innerRadius={44} outerRadius={80} />
        </group>

        <OrbitControls maxPolarAngle={Math.PI / 2.1} minDistance={20} maxDistance={180} />
      </Canvas>
    </div>
  );
};
