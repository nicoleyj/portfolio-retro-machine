import { useMemo } from "react";
import { useTexture } from "@react-three/drei";
import * as THREE from "three";

const MATCAP_URL = "/assets/3d-quotes/matcap.png";

// One matcap material shared by the text and every shape. A matcap is a
// small image of a lit sphere, so it looks shaded without any lights.
export function useMatcap() {
	const texture = useTexture(MATCAP_URL, (t) => {
		t.colorSpace = THREE.SRGBColorSpace;
	});
	return useMemo(
		() => new THREE.MeshMatcapMaterial({ matcap: texture }),
		[texture],
	);
}
