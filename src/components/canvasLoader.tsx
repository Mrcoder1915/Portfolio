import { Html, useProgress } from "@react-three/drei"

const CanvasLoader = () => {
    const {progress} = useProgress()
  return (
    <Html>
        <p className="w-28">{progress}% Loaded</p>
    </Html>
  )
}

export default CanvasLoader
