import { useEffect, useRef } from "react";
import Key from "./Key";
import { KEYS } from "../data/keys";
import type { DialogId } from "../data/dialogs";
import { useTypewriter } from "../hooks/useTypewriter";
import { useKeyboard } from "../hooks/useKeyboard";
import { useWave } from "../hooks/useWave";

type MachineProps = {
	dialogOpen: boolean;
	onOpen: (id: DialogId) => void;
};

export default function Machine({ dialogOpen, onOpen }: MachineProps) {
	const deviceRef = useRef<HTMLDivElement>(null);
	const { screen, explore, leave, playStory, showTyping, mode } =
		useTypewriter();
	const { downKeys, lastTyped } = useKeyboard({
		deviceRef,
		dialogOpen,
		openDialog: onOpen,
		explore,
		playStory,
		showTyping,
	});
	const hop = useWave({ deviceRef, dialogOpen, mode, lastTyped });

	// When a pop-up closes, go back to the story (unless a key still has focus).
	useEffect(() => {
		if (!dialogOpen) leave();
	}, [dialogOpen, leave]);

	return (
		// Centre: the machine
		<div className="machine">
			<div className="device" id="device" ref={deviceRef}>
				<picture>
					<source
						srcSet="/assets/retro-device.webp"
						type="image/webp"
					/>
					<img
						className="device__photo"
						src="/assets/retro-device.png"
						width="1315"
						height="1196"
						alt="A yellow retro computer with a dark screen and nine mechanical keys spelling PORTFOLIO."
					/>
				</picture>

				{/* The screen: always typing. No aria-live, so screen readers aren't flooded. */}
				<div className="screen" aria-hidden="true">
					<div className="screen__bar">
						<span>YU-JOU / PORTFOLIO.EXE</span>
						<span className="screen__tag">{screen.tag}</span>
					</div>
					<p className="screen__head">
						<span className="screen__prompt">&gt;&nbsp;</span>
						<span>{screen.head}</span>
						<span className="cursor"></span>
					</p>
					<p className="screen__detail">{screen.detail}</p>
				</div>

				{/* Nine keycaps on the nine switches: P O R T F / O L I / wide O */}
				<div className="keys" id="keys">
					{KEYS.map((k, i) => (
						<Key
							key={i}
							data={k}
							onOpen={onOpen}
							onExplore={explore}
							onLeave={leave}
							isDown={downKeys.includes(k)}
							isHopping={hop === i}
						/>
					))}
				</div>
			</div>
			<p className="hint">
				<span className="hint--hover">
					Hover a key · or just start <kbd>Typing</kbd>
				</span>
				<span className="hint--touch">Tap a key to explore</span>
			</p>
		</div>
	);
}
