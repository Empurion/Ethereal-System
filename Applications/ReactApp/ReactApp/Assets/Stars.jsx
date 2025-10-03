import { useRef, Suspense } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { Points, PointMaterial, Preload } from "@react-three/drei";
import * as random from "maath/random/dist/maath-random.esm";

const generatePoints = () => {
    return random.inSphere(new Float32Array(6000), { radius: 1.2 });
};

const Stars = (props) => {
    const ref = useRef();
    const points = generatePoints();

    useFrame(() => {
        if (ref.current) {
            ref.current.rotation.x -= 0.001; // Adjust the rotation speed here
            ref.current.rotation.y -= 0.0015; // Adjust the rotation speed here
        }
    });

    return (
        <group rotation={[0, 0, Math.PI / 4]}>
            {points.length > 0 && (
                <Points ref={ref} positions={points} stride={3} frustumCulled {...props}>
                    <PointMaterial
                        transparent
                        color='#0051FF'
                        size={0.003}
                        sizeAttenuation={true}
                        depthWrite={true}
                    />
                </Points>
            )}
        </group>
    );
};

const StarsCanvas = () => {
    return (
        <div style={{ width: "100vw", height: "100vh", position: "fixed", top: 0, left: 0, zIndex: -1 }}>
            <Canvas camera={{ position: [0, 0, 1] }}>
                <Suspense fallback={null}>
                    <Stars />
                </Suspense>
                <Preload all />
            </Canvas>
        </div>
    );
};

export default StarsCanvas;
