import Key from "./components/Key";
import { KEYS } from "./data/keys";
import { useRef, useState } from "react";
import { useTypewriter } from "./hooks/useTypewriter";
import { useKeyboard } from "./hooks/useKeyboard";
import { useWave } from "./hooks/useWave";
import { useReveal } from "./hooks/useReveal";
import { CONTACT_URL } from "./data/site";
import Dialog from "./components/Dialog";
import type { DialogId } from "./data/dialogs";

export default function App() {
	const [dialog, setDialog] = useState<DialogId | null>(null);
	const deviceRef = useRef<HTMLDivElement>(null);
	const { screen, explore, leave, playStory, showTyping, mode } =
		useTypewriter();
	const { downKeys, lastTyped } = useKeyboard({
		deviceRef,
		dialogOpen: dialog !== null,
		openDialog: setDialog,
		explore,
		playStory,
		showTyping,
	});
	const hop = useWave({
		deviceRef,
		dialogOpen: dialog !== null,
		mode,
		lastTyped,
	});
	useReveal();

	return (
		<>
			{/* Navigation */}
			<header className="nav">
				<a
					className="nav__logo"
					href="#top"
					aria-label="Yu-Jou (Nicole) Yang, back to the top"
				>
					<img src="/assets/logo.svg" alt="" width="64" height="40" />
				</a>
				<nav className="nav__links" aria-label="Main">
					<button type="button" onClick={() => setDialog("work")}>
						Work
					</button>
					<button type="button" onClick={() => setDialog("about")}>
						About
					</button>
					<a href="/projects/trace/">Case study</a>
					<button type="button" onClick={() => setDialog("resume")}>
						Résumé
					</button>
				</nav>
				<a
					className="nav__talk"
					href={CONTACT_URL}
					target="_blank"
					rel="noopener noreferrer"
				>
					Let's Talk <span aria-hidden="true">↗</span>
				</a>
			</header>

			{/* Hero */}
			<main id="top">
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
								A frontend developer with a curious mind,
								building AI products that feel good to use. Most
								people call me Nicole.
							</p>
							<ul
								className="intro__facts"
								aria-label="At a glance"
							>
								<li>7 yrs frontend</li>
								<li>MiTAC · BenQ · Supermicro</li>
								<li>Master's, UPF Barcelona</li>
							</ul>
						</div>

						{/* Centre: the machine */}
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
										<span className="screen__tag">
											{screen.tag}
										</span>
									</div>
									<p className="screen__head">
										<span className="screen__prompt">
											&gt;&nbsp;
										</span>
										<span>{screen.head}</span>
										<span className="cursor"></span>
									</p>
									<p className="screen__detail">
										{screen.detail}
									</p>
								</div>

								{/* Nine keycaps on the nine switches: P O R T F / O L I / wide O */}
								<div className="keys" id="keys">
									<div className="keys" id="keys">
										{KEYS.map((k, i) => (
											<Key
												key={i}
												data={k}
												onOpen={setDialog}
												onExplore={explore}
												onLeave={leave}
												isDown={downKeys.includes(k)}
												isHopping={hop === i}
											/>
										))}
									</div>
								</div>
							</div>
							<p className="hint">
								<span className="hint--hover">
									Hover a key · or just start{" "}
									<kbd>Typing</kbd>
								</span>
								<span className="hint--touch">
									Tap a key to explore
								</span>
							</p>
						</div>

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
								7 years shipping websites ✦ MiTAC · BenQ ·
								Supermicro ✦ Master's thesis: TRACE ✦ Based in
								Barcelona ✦&nbsp;
							</span>
							<span>
								7 years shipping websites ✦ MiTAC · BenQ ·
								Supermicro ✦ Master's thesis: TRACE ✦ Based in
								Barcelona ✦&nbsp;
							</span>
						</div>
					</div>
				</div>

				{/* Featured project: TRACE */}
				<section
					className="featured"
					id="featured"
					aria-labelledby="featured-title"
					tabIndex={-1}
				>
					<div className="featured__text reveal">
						<p className="featured__label">Featured project</p>
						<h2 className="featured__title" id="featured-title">
							TRACE
						</h2>
						<p className="featured__tagline">
							An AI shopping agent that asks before it pays.
						</p>
						<p className="featured__lead">
							Tell it what you want in your own words. It finds
							the item, checks the RFID-tagged inventory, and
							waits for your OK before any money moves.
						</p>
						<ul className="featured__facts">
							<li>
								<b>18,538</b>
								<span>RFID-tagged items</span>
							</li>
							<li>
								<b>13 of 15</b>
								<span>test scenarios passed fully</span>
							</li>
							<li>
								<b>Stripe</b>
								<span>checkout inside the chat</span>
							</li>
						</ul>
						<div className="featured__actions">
							<a
								className="btn btn--yellow"
								href="https://trace-frontend-app.vercel.app"
								target="_blank"
								rel="noopener noreferrer"
							>
								Try the live demo{" "}
								<span aria-hidden="true">↗</span>
							</a>
							<a className="btn" href="projects/trace/">
								Read the case study{" "}
								<span aria-hidden="true">→</span>
							</a>
						</div>
						<p className="featured__meta">
							Master's thesis, 2025–26. Next.js, Express, GPT-4o,
							LangChain. Designed and built solo, with Claude as
							coding partner.
						</p>
					</div>

					<div className="featured__visual reveal">
						<figure className="featured__shot">
							<img
								src="/assets/trace.jpg"
								width="1000"
								height="568"
								loading="lazy"
								decoding="async"
								alt="TRACE start screen asking: What are you looking for?"
							/>
						</figure>
					</div>
				</section>

				{/* Before TRACE: industry work, so the 7 years are visible without opening a pop-up */}
				<section
					className="shipped reveal"
					aria-labelledby="shipped-title"
				>
					<h2 className="shipped__label" id="shipped-title">
						Before TRACE
					</h2>
					<ul className="shipped__list">
						<li className="shipped__card">
							<p className="shipped__when">
								Supermicro · 2022–2025
							</p>
							<h3 className="shipped__title">
								Public SEO Glossary
							</h3>
							<p className="shipped__tech">Drupal · Twig</p>
							<a
								className="shipped__link"
								href="https://www.supermicro.com/en/glossary"
								target="_blank"
								rel="noopener noreferrer"
							>
								See it live <span aria-hidden="true">↗</span>
							</a>
						</li>
						<li className="shipped__card">
							<p className="shipped__when">BenQ · 2020–2022</p>
							<h3 className="shipped__title">
								B2C website revamp, phase one
							</h3>
							<p className="shipped__tech">Vue · AEM · GSAP</p>
							<a
								className="shipped__link"
								href="https://www.benq.com/en-us/index.html"
								target="_blank"
								rel="noopener noreferrer"
							>
								benq.com <span aria-hidden="true">↗</span>
							</a>
						</li>
					</ul>
				</section>
			</main>

			{/* One dialog, filled from the templates below */}
			<Dialog
				open={dialog}
				onClose={() => {
					setDialog(null);
					leave();
				}}
			/>
		</>
	);
}
