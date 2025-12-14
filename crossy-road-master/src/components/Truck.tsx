import * as THREE from "three";
import { useRef, useMemo } from "react";
import { tileSize } from "../constants";
import { Wheel } from "./Wheel";
import useVehicleAnimation from "../hooks/useVehicleAnimation";
import useHitDetection from "../hooks/useHitDetection";

type Props = {
  rowIndex: number;
  initialTileIndex: number;
  direction: boolean;
  speed: number;
  color?: THREE.ColorRepresentation;
};

const OUTLINE_LAYERS = [1.01, 1.03, 1.05]; // more layers = thicker


export function Truck({
  rowIndex,
  initialTileIndex,
  direction,
  speed,
}: Props) {
  const truck = useRef<THREE.Group>(null);

  useVehicleAnimation(truck, direction, speed);
  useHitDetection(truck, rowIndex);

  const BODY_COLOR = "black";
  const NEON_COLOR = "#00aaff";

  /** Shared materials */
  const bodyMaterial = useMemo(
    () => new THREE.MeshStandardMaterial({ color: BODY_COLOR }),
    []
  );

  const neonMaterial = useMemo(
    () =>
      new THREE.LineBasicMaterial({
        color: NEON_COLOR,
        transparent: true,
        opacity: 0.9,
      }),
    []
  );

  /** Geometries */
  const bodyGeo = useMemo(
    () => new THREE.BoxGeometry(70, 35, 35),
    []
  );
  const cabinGeo = useMemo(
    () => new THREE.BoxGeometry(30, 30, 30),
    []
  );

  return (
    <group
      ref={truck}
      position-x={initialTileIndex * tileSize}
      rotation-z={direction ? 0 : Math.PI}
    >
      {/* ================= BODY ================= */}
      <mesh geometry={bodyGeo} material={bodyMaterial} position={[-15, 0, 25]} />

      <mesh geometry={cabinGeo} material={bodyMaterial} position={[35, 0, 20]} />

      {/* ================= NEON BORDER ================= */}
      {OUTLINE_LAYERS.map((s) => (
  <lineSegments
    key={`body-outline-${s}`}
    geometry={new THREE.EdgesGeometry(bodyGeo)}
    material={neonMaterial}
    position={[-15, 0, 25]}
    scale={[s, s, s]}
  />
))}

{OUTLINE_LAYERS.map((s) => (
  <lineSegments
    key={`cabin-outline-${s}`}
    geometry={new THREE.EdgesGeometry(cabinGeo)}
    material={neonMaterial}
    position={[35, 0, 20]}
    scale={[s, s, s]}
  />
))}

      {/* ================= WHEELS ================= */}
      <Wheel x={-35} />
      <Wheel x={5} />
      <Wheel x={37} />
    </group>
  );
}
