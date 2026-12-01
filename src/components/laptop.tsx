import { Suspense, type ReactElement } from "react";
import { Canvas } from "@react-three/fiber";
import {
  OrbitControls,
  Preload,
  useGLTF,
  Environment,
} from "@react-three/drei";
import CanvasLoader from "./canvasLoader.js";

useGLTF.preload("/laptop/Laptop.glb");

const Computer = (): ReactElement => {
  const Laptop = useGLTF("/laptop/Laptop.glb");
  return (
    <mesh>
      <hemisphereLight intensity={0.5} />
      <ambientLight intensity={0.15} />
      <directionalLight position={[10, 10, 15]} intensity={5.5} />
      <spotLight intensity={3} />
      <primitive
        object={Laptop.scene}
        scale={15}
        position={[50, -40, -50]}
        rotation={[0.5, 6.4, -0.05]}
      />
    </mesh>
  );
};

const CanvasComponent = (): ReactElement => {
  return (
    <Canvas
      dpr={[1, 2]}
      frameloop="demand"
      shadows
      camera={{ position: [21, 50, 200], fov: 30 }}
      gl={{ preserveDrawingBuffer: true }}
    >
      <Suspense fallback={<CanvasLoader />}>
        {/* enableZoom={false}: Disables scroll-to-zoom
          enablePan={false}: Prevents dragging the model off-center with right-click
          minPolarAngle & maxPolarAngle: Locks vertical rotation. 
          Math.PI / 2 is exactly horizontal. Adjust the divisor (e.g., 2.5) if you want a slightly higher viewing angle.
        */}
        <OrbitControls
          enableZoom={false}
          enablePan={false}
          minPolarAngle={Math.PI / 2.2}
          maxPolarAngle={Math.PI / 2.2}
        />
        <Environment preset="city" background={false} />
        <Computer />
      </Suspense>

      <Preload all />
    </Canvas>
  );
};

export default CanvasComponent;
