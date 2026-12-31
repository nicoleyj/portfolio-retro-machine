import { useCallback, useEffect, useRef, useState } from "react";
import { STORY, type ScreenText } from "../data/story";

export type Mode = "story" | "explore" | "you";

const sleep = (ms: number) => new Promise((r) => setTimeout(r, ms));
const rand = (min: number, max: number) => min + Math.random() * (max - min);
const reducedMotion = () =>
	matchMedia("(prefers-reduced-motion: reduce)").matches;

export function useTypewriter() {
	const [screen, setScreen] = useState<ScreenText>({
		tag: "HELLO",
		head: "",
		detail: "",
	});
	const run = useRef(0);
	const storyIndex = useRef(0);
	const mode = useRef<Mode>("story");
	const leaveTimer = useRef(0);

	// Bumping the run number makes any typing loop that's running stop.
	const cancel = useCallback(() => {
		run.current++;
		clearTimeout(leaveTimer.current);
	}, []);

	// Types `text` into one line, a character at a time.
	// Returns false if something newer took over the screen.
	const typeInto = useCallback(
		async (
			id: number,
			field: "head" | "detail",
			text: string,
			speed: (char: string) => number,
		) => {
			const chars = [...text];
			for (let i = 1; i <= chars.length; i++) {
				if (id !== run.current) return false;
				const part = chars.slice(0, i).join("");
				setScreen((s) => ({ ...s, [field]: part }));
				await sleep(speed(chars[i - 1]));
			}
			return id === run.current;
		},
		[],
	);

	const eraseHead = useCallback(
		async (id: number, text: string, ms: number) => {
			const chars = [...text];
			for (let i = chars.length - 1; i >= 0; i--) {
				if (id !== run.current) return false;
				const part = chars.slice(0, i).join("");
				setScreen((s) => ({ ...s, head: part }));
				await sleep(ms);
			}
			return id === run.current;
		},
		[],
	);

	const playStory = useCallback(async () => {
		const id = ++run.current;
		mode.current = "story";
		while (id === run.current) {
			const { tag, head, detail } =
				STORY[storyIndex.current % STORY.length];
			storyIndex.current++;
			if (reducedMotion()) {
				setScreen({ tag, head, detail });
				await sleep(4000);
				continue;
			}
			setScreen({ tag, head: "", detail: "" });
			const headSpeed = (c: string) =>
				rand(110, 200) + (c === " " ? 160 : 0);
			if (!(await typeInto(id, "head", head, headSpeed))) return;
			await sleep(260);
			if (!(await typeInto(id, "detail", detail, () => rand(22, 40))))
				return;
			await sleep(2800);
			if (id !== run.current) return;
			setScreen((s) => ({ ...s, detail: "" }));
			if (!(await eraseHead(id, head, 45))) return;
			await sleep(380);
		}
	}, [typeInto, eraseHead]);

	// Hovering or focusing a key: type its name and description.
	const explore = useCallback(
		async (name: string, desc: string) => {
			clearTimeout(leaveTimer.current);
			const id = ++run.current;
			mode.current = "explore";
			if (reducedMotion()) {
				setScreen({ tag: "EXPLORE", head: name, detail: desc });
				return;
			}
			setScreen({ tag: "EXPLORE", head: "", detail: "" });
			if (!(await typeInto(id, "head", name, () => 42))) return;
			await typeInto(id, "detail", desc, () => 16);
		},
		[typeInto],
	);

	// Leaving a key: go back to the story, unless another key took over.
	const leave = useCallback(() => {
		clearTimeout(leaveTimer.current);
		leaveTimer.current = window.setTimeout(() => {
			const focusedKey =
				document.activeElement?.classList.contains("key");
			const hoveredKey = document.querySelector(".key:hover");
			if (mode.current === "explore" && !focusedKey && !hoveredKey) {
				playStory();
			}
		}, 350);
	}, [playStory]);

	// Real typing: show what's typed, instantly, and stop the story.
	const showTyping = useCallback(
		(typed: string, hint: string) => {
			cancel();
			mode.current = "you";
			setScreen({ tag: "YOU", head: typed, detail: hint });
		},
		[cancel],
	);

	// Start the story when the page loads; stop it when the page goes away.
	useEffect(() => {
		playStory();
		return cancel;
	}, [playStory, cancel]);

	return { screen, explore, leave, playStory, showTyping, mode };
}
