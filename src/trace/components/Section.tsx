import type { ReactNode } from "react";
import { SECTIONS, type SectionId } from "../data/sections";

type SectionProps = {
	id: SectionId;
	title: ReactNode;
	intro: ReactNode;
	children: ReactNode;
};

export default function Section({ id, title, intro, children }: SectionProps) {
	const index = SECTIONS.findIndex((s) => s.id === id);
	const num = String(index + 1).padStart(2, "0"); // 0 → "01"

	return (
		<section className="cs-section cs-wrap" id={id}>
			<header className="cs-head">
				<p className="cs-kicker">
					{num} / {SECTIONS[index].kicker}
				</p>
				<h2 className="cs-h2">{title}</h2>
				<p className="cs-intro">{intro}</p>
			</header>
			{children}
		</section>
	);
}
