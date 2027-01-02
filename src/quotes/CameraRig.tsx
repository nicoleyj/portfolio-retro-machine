import { useEffect, useRef } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";

const REACH = 8; // how far the camera moves at the edge of the screen
const EASE = 0.05; // how quickly it catches up (0 to 1)

// The camera drifts toward the mouse (or finger) and keeps looking at the text.
export default function CameraRig() {
	const target = useRef({ x: 0, y: 0 });
	const current = useRef({ x: 0, y: 0 });

	useEffect(() => {
		const aim = (clientX: number, clientY: number) => {
			target.current = {
				x: (clientX / window.innerWidth) * 2 - 1,
				y: -(clientY / window.innerHeight) * 2 + 1,
			};
		};
		const onMouse = (e: MouseEvent) => aim(e.clientX, e.clientY);
		const onTouch = (e: TouchEvent) => {
			const t = e.touches[0];
			if (t) aim(t.clientX, t.clientY);
		};
		window.addEventListener("mousemove", onMouse);
		window.addEventListener("touchmove", onTouch, { passive: true });
		return () => {
			window.removeEventListener("mousemove", onMouse);
			window.removeEventListener("touchmove", onTouch);
		};
	}, []);

	useFrame(({ camera }) => {
		const c = current.current;
		c.x = THREE.MathUtils.lerp(c.x, target.current.x * REACH, EASE);
		c.y = THREE.MathUtils.lerp(c.y, target.current.y * REACH, EASE);
		camera.position.x = c.x;
		camera.position.y = c.y;
		camera.lookAt(0, 0, 0);
	});

	return null;
}
