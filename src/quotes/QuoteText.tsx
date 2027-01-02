import { Center, Float, Text3D } from "@react-three/drei";
import { useThree } from "@react-three/fiber";
import { useMatcap } from "./useMatcap";

type QuoteTextProps = { quote: string; still: boolean };

export default function QuoteText({ quote, still }: QuoteTextProps) {
	const material = useMatcap();
	const { viewport } = useThree();
	const size = Math.min(0.5, viewport.width / 13); // smaller on phones

	return (
		<Float speed={still ? 0 : 2} rotationIntensity={2} floatIntensity={3}>
			<Center>
				<Text3D
					material={material}
					font="/assets/3d-quotes/playwrite-nz.json"
					size={size}
					height={0.2}
					lineHeight={0.8}
					curveSegments={12}
					bevelEnabled
					bevelThickness={0.2}
					bevelSize={0.02}
					bevelOffset={0}
					bevelSegments={5}
				>
					{quote}
				</Text3D>
			</Center>
		</Float>
	);
}
