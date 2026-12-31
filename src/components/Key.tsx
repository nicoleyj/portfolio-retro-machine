import type { CSSProperties, PointerEvent } from "react";
import type { KeyData } from "../data/keys";
import type { DialogId } from "../data/dialogs";

type KeyProps = {
	data: KeyData;
	onOpen: (id: DialogId) => void;
	onExplore: (name: string, desc: string) => void;
	onLeave: () => void;
	isDown: boolean;
	isHopping: boolean;
};

export default function Key({
	data,
	onOpen,
	onExplore,
	onLeave,
	isDown,
	isHopping,
}: KeyProps) {
	const { letter, cap, name, desc, label, color, pos, dialog, href, wide } =
		data;

	const className = [
		"key",
		`key--${color}`,
		wide && "key--wide",
		isDown && "is-down",
		isHopping && "is-hop",
	]
		.filter(Boolean)
		.join(" ");

	const style = {
		"--x": pos.x,
		"--y": pos.y,
		"--w": pos.w,
		"--h": pos.h,
	} as CSSProperties;

	const shared = {
		className,
		style,
		"data-letter": letter,
		"data-name": name,
		"data-desc": desc,
		"aria-label": label,
		onPointerEnter: (e: PointerEvent) => {
			if (e.pointerType === "mouse") onExplore(name, desc);
		},
		onPointerLeave: onLeave,
		onFocus: () => onExplore(name, desc),
		onBlur: onLeave,
	};

	const face = (
		<span className="key__face">
			<span className="key__top"></span>
			<span className="key__letter" aria-hidden="true">
				{letter.toUpperCase()}
			</span>
			<span className="key__cap">
				{cap}
				{wide && (
					<>
						{" "}
						<span aria-hidden="true">↵</span>
					</>
				)}
			</span>
		</span>
	);

	if (href) {
		return (
			<a
				href={href}
				data-enter={wide || undefined}
				target={wide ? "_blank" : undefined}
				rel={wide ? "noopener noreferrer" : undefined}
				{...shared}
			>
				{face}
			</a>
		);
	}

	return (
		<button
			type="button"
			onClick={() => {
				onExplore(name, desc);
				if (dialog) onOpen(dialog);
			}}
			{...shared}
		>
			{face}
		</button>
	);
}
