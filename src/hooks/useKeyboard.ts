import { useEffect, useRef, useState, type RefObject } from "react";
import { KEYS, type KeyData } from "../data/keys";
import type { DialogId } from "../data/dialogs";
import { CONTACT_URL } from "../data/site";

type Options = {
	deviceRef: RefObject<HTMLDivElement | null>;
	dialogOpen: boolean;
	openDialog: (id: DialogId) => void;
	explore: (name: string, desc: string) => void;
	playStory: () => void;
	showTyping: (typed: string, hint: string) => void;
};

const keysFor = (letter: string) => KEYS.filter((k) => k.letter === letter);

// The key Enter would open, or null. One letter picks its key. Letters with
// more than one key (the three Os) step through them: "o", "oo", "ooo".
// Typing more than that matches nothing.
function typedKey(typed: string): KeyData | null {
	const letters = [...typed.toLowerCase()];
	if (!letters.length || letters.some((l) => l !== letters[0])) return null;
	const matches = keysFor(letters[0]);
	if (!matches.length || letters.length > matches.length) return null;
	return matches[letters.length - 1];
}

function hintFor(key: KeyData | null): string {
	if (!key) return "You're typing on Yu-Jou's keyboard.";
	let hint = key.wide
		? "Press Enter to say hi on LinkedIn"
		: key.href
			? `Press Enter to go to ${key.cap}`
			: `Press Enter to open ${key.cap}`;
	const matches = keysFor(key.letter);
	const index = matches.indexOf(key);
	if (index < matches.length - 1) {
		hint += `\nType ${key.letter} again for ${matches[index + 1].cap}`;
	}
	return hint;
}

export function useKeyboard({
	deviceRef,
	dialogOpen,
	openDialog,
	explore,
	playStory,
	showTyping,
}: Options) {
	const [downKeys, setDownKeys] = useState<KeyData[]>([]);
	const typed = useRef("");
	const machineVisible = useRef(true);
	const lastTyped = useRef(0);

	// Only capture typing while the machine is on screen.
	useEffect(() => {
		const el = deviceRef.current;
		if (!el || !("IntersectionObserver" in window)) return;
		const io = new IntersectionObserver(
			([entry]) => {
				machineVisible.current = entry.isIntersecting;
			},
			{ threshold: 0.35 },
		);
		io.observe(el);
		return () => io.disconnect();
	}, [deviceRef]);

	useEffect(() => {
		let idleTimer = 0;
		let downTimer = 0;

		function press(keys: KeyData[]) {
			setDownKeys(keys);
			clearTimeout(downTimer);
			downTimer = window.setTimeout(() => setDownKeys([]), 140);
		}

		function update(onControl: boolean) {
			lastTyped.current = Date.now();
			const key = onControl ? null : typedKey(typed.current);
			showTyping(typed.current, hintFor(key));
			clearTimeout(idleTimer);
			idleTimer = window.setTimeout(
				() => {
					typed.current = "";
					playStory();
				},
				key ? 6000 : 3500,
			);
		}

		function activate(key: KeyData) {
			typed.current = "";
			clearTimeout(idleTimer);
			press([key]);
			if (key.dialog) {
				explore(key.name, key.desc);
				openDialog(key.dialog);
			} else if (key.wide) {
				playStory();
				window.open(CONTACT_URL, "_blank", "noopener,noreferrer");
			} else if (key.href) {
				playStory();
				location.hash = key.href;
			}
		}

		function onKeyDown(e: KeyboardEvent) {
			if (dialogOpen || !machineVisible.current) return;
			if (e.metaKey || e.ctrlKey || e.altKey) return;
			const t = e.target as HTMLElement;
			if (t.matches("input, textarea, select, [contenteditable]")) return;
			const control = t.closest("a, button");
			const onKey = !!control && control.matches(".key");
			const onControl = !!control && !onKey;

			if (e.key === "Tab") {
				typed.current = "";
				return;
			}
			if (e.key === "Backspace") {
				if (!typed.current) return;
				e.preventDefault();
				typed.current = [...typed.current].slice(0, -1).join("");
				update(onControl);
				return;
			}
			if (e.key === "Enter") {
				if (onControl) return;
				const key = typedKey(typed.current);
				if (key) {
					e.preventDefault();
					activate(key);
					return;
				}
				if (onKey) return;
				e.preventDefault();
				typed.current = "";
				press([KEYS[KEYS.length - 1]]);
				update(false);
				return;
			}
			if (e.key.length !== 1) return;
			if (e.key === " " && control) return;
			if (e.key === " ") e.preventDefault();
			typed.current = [...(typed.current + e.key)].slice(-28).join("");
			const target = onControl ? null : typedKey(typed.current);
			press(target ? [target] : keysFor(e.key.toLowerCase()));
			update(onControl);
		}

		document.addEventListener("keydown", onKeyDown);
		return () => {
			document.removeEventListener("keydown", onKeyDown);
			clearTimeout(idleTimer);
			clearTimeout(downTimer);
		};
	}, [dialogOpen, openDialog, explore, playStory, showTyping]);

	return { downKeys, lastTyped };
}
