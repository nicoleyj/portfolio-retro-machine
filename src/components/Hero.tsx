import Machine from "./Machine";
import type { DialogId } from "../data/dialogs";

type HeroProps = {
	dialogOpen: boolean;
	onOpen: (id: DialogId) => void;
};

export default function Hero({ dialogOpen, onOpen }: HeroProps) {
	return (
		<div className="hero">
			<section className="hero__grid">
				{/* Left: intro */}
				<div className="intro">
					<p className="intro__status">
						<span className="dot" aria-hidden="true"></span>
						Available for work
					</p>
					<h1 className="intro__title">
						Hi, I'm <em>Yu-Jou.</em>
					</h1>
					<p className="intro__sub">
						A frontend developer with a curious mind, building AI
						products that feel good to use. Most people call me
						Nicole.
					</p>
					<ul className="intro__facts" aria-label="At a glance">
						<li>7 yrs frontend</li>
						<li>MiTAC · BenQ · Supermicro</li>
						<li>Master's, UPF Barcelona</li>
					</ul>
				</div>
				<Machine dialogOpen={dialogOpen} onOpen={onOpen} />

				{/* Right: what I do */}
				<div className="does">
					<p className="does__label">What I do</p>
					<ul className="does__list">
						<li>
							Frontend <em>development</em>
						</li>
						<li>
							Creative <em>coding</em>
						</li>
						<li>
							3D &amp; motion <em>design</em>
						</li>
						<li>
							AI product <em>interfaces</em>
						</li>
					</ul>
					<p className="credit">
						Design concept by{" "}
						<a
							href="https://www.instagram.com/ui.debbie/"
							target="_blank"
							rel="noopener noreferrer"
						>
							ui.debbie
						</a>
						.
					</p>
				</div>
			</section>

			{/* Marquee */}
			<div
				className="strip"
				aria-label="7 years shipping websites for MiTAC, BenQ and Supermicro. Master's thesis: TRACE. Based in Barcelona."
			>
				<div className="strip__track" aria-hidden="true">
					<span>
						7 years shipping websites ✦ MiTAC · BenQ · Supermicro ✦
						Master's thesis: TRACE ✦ Based in Barcelona ✦&nbsp;
					</span>
					<span>
						7 years shipping websites ✦ MiTAC · BenQ · Supermicro ✦
						Master's thesis: TRACE ✦ Based in Barcelona ✦&nbsp;
					</span>
				</div>
			</div>
		</div>
	);
}
