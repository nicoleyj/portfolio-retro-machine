import { Suspense } from "react";
import { Canvas } from "@react-three/fiber";
import { OrbitControls } from "@react-three/drei";
import QuoteText from "./QuoteText";
import Shapes from "./Shapes";
import CameraRig from "./CameraRig";

type SceneProps = { quote: string; still: boolean };

export default function Scene({ quote, still }: SceneProps) {
	return (
		<div className="q-scene" aria-hidden="true">
			<Canvas
				camera={{ position: [0, 0, 10], fov: 45 }}
				frameloop={still ? "demand" : "always"}
			>
				<Suspense fallback={null}>
					<QuoteText quote={quote} still={still} />
					<Shapes />
				</Suspense>
				{!still && <CameraRig />}
				<OrbitControls minDistance={5} maxDistance={15} />
			</Canvas>
		</div>
	);
}
