import * as THREE from "three";
import { Bounds } from "@react-three/drei";
import { useRef, useEffect, useState } from "react";
import { useThree, useFrame } from "@react-three/fiber";
import { DirectionalLight } from "./DirectionalLight";
import usePlayerAnimation from "../hooks/usePlayerAnimation";
import { setRef } from "../stores/player";
//preset
function VoxelDuck() {
  const bodyColor = "#ffdb00";
  const beakColor = "#ff8c00";

  // PRESERVED: Your "Good" Initial Position
  return (
    <group position={[0, 0, 0]} rotation={[1.6, -Math.PI, 0]}>
      <mesh position={[0, 5, 0]} castShadow receiveShadow>
        <boxGeometry args={[10, 8, 12]} />
        <meshLambertMaterial color={bodyColor} flatShading />
      </mesh>
      <mesh position={[0, 11, 4]} castShadow receiveShadow>
        <boxGeometry args={[8, 8, 8]} />
        <meshLambertMaterial color={bodyColor} flatShading />
      </mesh>
      <mesh position={[0, 10, 9]} castShadow receiveShadow>
        <boxGeometry args={[4, 2, 4]} />
        <meshLambertMaterial color={beakColor} flatShading />
      </mesh>
      <mesh position={[2.5, 12, 8.1]}>
        <boxGeometry args={[1, 1, 0.5]} />
        <meshLambertMaterial color="black" flatShading />
      </mesh>
      <mesh position={[-2.5, 12, 8.1]}>
        <boxGeometry args={[1, 1, 0.5]} />
        <meshLambertMaterial color="black" flatShading />
      </mesh>
      <mesh position={[5.5, 6, 0]} castShadow receiveShadow>
        <boxGeometry args={[1, 5, 8]} />
        <meshLambertMaterial color={bodyColor} flatShading />
      </mesh>
      <mesh position={[-5.5, 6, 0]} castShadow receiveShadow>
        <boxGeometry args={[1, 5, 8]} />
        <meshLambertMaterial color={bodyColor} flatShading />
      </mesh>
      <mesh position={[2, 1, 0]} castShadow receiveShadow>
        <boxGeometry args={[2, 4, 2]} />
        <meshLambertMaterial color={beakColor} flatShading />
      </mesh>
      <mesh position={[-2, 1, 0]} castShadow receiveShadow>
        <boxGeometry args={[2, 4, 2]} />
        <meshLambertMaterial color={beakColor} flatShading />
      </mesh>
      <mesh position={[2, 0, 1]} castShadow receiveShadow>
        <boxGeometry args={[3, 1, 4]} />
        <meshLambertMaterial color={beakColor} flatShading />
      </mesh>
      <mesh position={[-2, 0, 1]} castShadow receiveShadow>
        <boxGeometry args={[3, 1, 4]} />
        <meshLambertMaterial color={beakColor} flatShading />
      </mesh>
    </group>
  );
}

export function Player() {
  const player = useRef<THREE.Group>(null); 
  const pivot = useRef<THREE.Group>(null);  
  const lightRef = useRef<THREE.DirectionalLight>(null);
  
  // LOGIC STATE
  const [target, setTarget] = useState({ x: 0, y: 0 });
  const [moving, setMoving] = useState(false);

  // We store the initial camera offset so we can maintain relative distance
  const [cameraOffset] = useState(new THREE.Vector3(200, -200, 200)); 

  usePlayerAnimation(player);

  useEffect(() => {
    if (!player.current || !lightRef.current) return;
    
    // FIX: Do NOT add camera to player.current. 
    // Just set the light target.
    lightRef.current.target = player.current;
    
    setRef(player.current);
  }, []);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (moving) return;

      const STEP = 15;
      let nextX = target.x;
      let nextY = target.y;
      
      let nextRotation = 0;
      let hasInput = false;

      switch (e.key) {
        case "ArrowLeft":
        case "a":
          nextX += STEP;
          nextRotation = Math.PI / 2; 
          hasInput = true;
          break;
        case "ArrowRight":
        case "d":
          nextX -= STEP;
          nextRotation = -Math.PI / 2; 
          hasInput = true;
          break;
        case "ArrowUp":
        case "w":
          nextY += STEP;
          nextRotation = Math.PI; 
          hasInput = true;
          break;
        case "ArrowDown":
        case "s":
          nextY -= STEP;
          nextRotation = 0; 
          hasInput = true;
          break;
      }

      if (hasInput) {
        if (pivot.current) {
          pivot.current.rotation.z = nextRotation;
        }
        setTarget({ x: nextX, y: nextY });
        setMoving(true);
        setTimeout(() => setMoving(false), 200); 
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [target, moving]);

  useFrame((state, delta) => {
    if (!player.current) return;

    const speed = 15 * delta;

    // 1. Move Player Smoothly
    player.current.position.x = THREE.MathUtils.lerp(player.current.position.x, target.x, speed);
    player.current.position.y = THREE.MathUtils.lerp(player.current.position.y, target.y, speed);

    // 2. Move Camera Smoothly (Manual Follow)
    // We calculate where the camera SHOULD be based on the player's new position
    const targetCameraPos = new THREE.Vector3(
      player.current.position.x + cameraOffset.x,
      player.current.position.y + cameraOffset.y,
      cameraOffset.z 
    );

    // Lerp the camera position for smoothness
    state.camera.position.lerp(targetCameraPos, 0.1);
    
    // Make sure camera always looks at the player
    state.camera.lookAt(player.current.position);
  });

  return (
    <Bounds fit clip observe margin={10}>
      <group ref={player}>
        <group ref={pivot}>
          <VoxelDuck />
        </group>
        <DirectionalLight ref={lightRef} />
      </group>
    </Bounds>
  );
  
}