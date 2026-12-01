import { Suspense, type ReactElement } from "react";
import { Canvas } from "@react-three/fiber";
import {
  OrbitControls,
  Preload,
  useGLTF,
  Environment,
} from "@react-three/drei";
// import { AxesHelper } from 'three'
import CanvasLoader from "./canvasLoader.js";

useGLTF.preload("/cpu/scene1.glb");

const Computer = (): ReactElement => {
  const Cpu = useGLTF("/cpu/scene1.glb");
  return (
    <mesh>
      <hemisphereLight intensity={0.5} />
      <ambientLight intensity={0.15} />
      <directionalLight position={[10, 10, 10]} intensity={2.5} />
      <spotLight intensity={3} />
      <primitive
        object={Cpu.scene}
        scale={30}
        position={[2, -5, 0]}
        rotation={[0, 2.2, 0]}
      />
    </mesh>
  );
};
const canvas = (): ReactElement => {
  return (
    <Canvas
      dpr={[1, 2]}
      frameloop="demand"
      shadows
      camera={{ position: [21, 20, 30], fov: 30 }}
      gl={{ preserveDrawingBuffer: true }}
    >
      <Suspense fallback={<CanvasLoader />}>
        <OrbitControls />
        <Environment preset="warehouse" background={false} />
        <Computer />
      </Suspense>

      <Preload all />
    </Canvas>
  );
};

export default canvas;
