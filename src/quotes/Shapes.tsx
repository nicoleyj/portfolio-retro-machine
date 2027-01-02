import { useMemo, useRef } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";
import { DONUTS, SHAPES, type ShapeData, type ShapeKind } from "./layout";
import { useMatcap } from "./useMatcap";

type Geometries = Record<ShapeKind | "donut", THREE.BufferGeometry>;

function Donut({
	data,
	geometry,
	material,
}: {
	data: (typeof DONUTS)[number];
	geometry: THREE.BufferGeometry;
	material: THREE.Material;
}) {
	const ref = useRef<THREE.Mesh>(null);
	useFrame((_, delta) => {
		if (ref.current) ref.current.rotation.y += delta * 0.2;
	});
	return (
		<mesh
			ref={ref}
			geometry={geometry}
			material={material}
			position={data.position}
			scale={data.scale}
			rotation={data.rotation}
		/>
	);
}

function FloatingShape({
	data,
	geometry,
	material,
}: {
	data: ShapeData;
	geometry: THREE.BufferGeometry;
	material: THREE.Material;
}) {
	const ref = useRef<THREE.Mesh>(null);
	useFrame((_, delta) => {
		const mesh = ref.current;
		if (!mesh) return;
		const step = delta * data.speed;
		mesh.rotation.x += step * data.direction;
		mesh.rotation.y += step;
		mesh.rotation.z += step * 0.5 * data.direction;
	});
	return (
		<mesh
			ref={ref}
			geometry={geometry}
			material={material}
			position={data.position}
			scale={data.scale}
			rotation={data.rotation}
		/>
	);
}

export default function Shapes() {
	const material = useMatcap();

	// One geometry per kind, shared by every mesh of that kind.
	const geometries = useMemo<Geometries>(
		() => ({
			donut: new THREE.TorusGeometry(1, 0.6, 16, 32),
			box: new THREE.BoxGeometry(1, 1, 1),
			octahedron: new THREE.OctahedronGeometry(1, 0),
			icosahedron: new THREE.IcosahedronGeometry(1, 0),
			cone: new THREE.ConeGeometry(0.6, 1.4, 6),
			ring: new THREE.TorusGeometry(1, 0.15, 8, 24),
		}),
		[],
	);

	return (
		<>
			{DONUTS.map((d, i) => (
				<Donut
					key={`donut-${i}`}
					data={d}
					geometry={geometries.donut}
					material={material}
				/>
			))}
			{SHAPES.map((s, i) => (
				<FloatingShape
					key={`shape-${i}`}
					data={s}
					geometry={geometries[s.kind]}
					material={material}
				/>
			))}
		</>
	);
}
