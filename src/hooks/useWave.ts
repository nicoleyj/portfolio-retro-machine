import { useEffect, useState, type RefObject } from "react";
import { KEYS } from "../data/keys";
import type { Mode } from "./useTypewriter";

type Options = {
	deviceRef: RefObject<HTMLDivElement | null>;
	dialogOpen: boolean;
	mode: RefObject<Mode>;
	lastTyped: RefObject<number>;
};

const STEP = 460; // ms between one key's hop and the next

// Every 10 s the keys hop one after another: P O R T F O L I O.
// Returns the index of the key that's hopping, or -1.
export function useWave({ deviceRef, dialogOpen, mode, lastTyped }: Options) {
	const [hop, setHop] = useState(-1);

	useEffect(() => {
		const device = deviceRef.current;
		if (!device || dialogOpen) return;
		if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;

		let pointerOnDevice = false;
		const onEnter = () => {
			pointerOnDevice = true;
		};
		const onLeave = () => {
			pointerOnDevice = false;
		};
		device.addEventListener("pointerenter", onEnter);
		device.addEventListener("pointerleave", onLeave);

		let steps: number[] = [];
		const blocked = () =>
			document.hidden ||
			pointerOnDevice ||
			mode.current === "you" ||
			Date.now() - lastTyped.current < 3500 ||
			!!document.activeElement?.classList.contains("key");

		function wave() {
			if (blocked()) return;
			steps = KEYS.map((_, i) =>
				window.setTimeout(
					() => setHop(pointerOnDevice ? -1 : i),
					i * STEP,
				),
			);
			steps.push(window.setTimeout(() => setHop(-1), KEYS.length * STEP));
		}

		const first = window.setTimeout(wave, 1800);
		const every = window.setInterval(wave, 10000);

		return () => {
			clearTimeout(first);
			clearInterval(every);
			steps.forEach((t) => clearTimeout(t));
			device.removeEventListener("pointerenter", onEnter);
			device.removeEventListener("pointerleave", onLeave);
			setHop(-1);
		};
	}, [deviceRef, dialogOpen, mode, lastTyped]);

	return hop;
}
