import type { ReactNode } from "react";

export type DialogId =
	| "work"
	| "about"
	| "industry"
	| "resume"
	| "toolkit"
	| "offscreen"
	| "learning";

export const DIALOGS: Record<DialogId, ReactNode> = {
	work: (
		<>
			<h2 id="dialog-title">Selected Work</h2>
			<p>
				Things I designed and built myself, from first sketch to
				shipped.
			</p>
			<ul className="dialog__list">
				<li>
					<a href="/projects/trace/">
						TRACE{" "}
						<small>
							AI shopping agent · Master's thesis · case study
						</small>
					</a>
				</li>
				<li>
					<a href="/projects/3d-quotes/">
						3D Quotes{" "}
						<small>
							React Three Fiber · my previous portfolio's homepage
						</small>
					</a>
				</li>
				<li>
					<a
						href="https://openprocessing.org/@nicoleyj/944708"
						target="_blank"
						rel="noopener noreferrer"
					>
						Particle System{" "}
						<small>
							p5.js · particles that react to every slider
						</small>{" "}
						↗
					</a>
				</li>
				<li>
					<a
						href="https://openprocessing.org/@nicoleyj/926291"
						target="_blank"
						rel="noopener noreferrer"
					>
						HSB Circle{" "}
						<small>
							p5.js · a colour wheel you steer with your mouse
						</small>{" "}
						↗
					</a>
				</li>
				<li>
					<a
						href="https://openprocessing.org/@nicoleyj/930466"
						target="_blank"
						rel="noopener noreferrer"
					>
						Flexible Minion <small>p5.js sketch</small> ↗
					</a>
				</li>
			</ul>
		</>
	),
	about: (
		<>
			<h2 id="dialog-title">About</h2>
			<p>
				Hi, I'm <strong>Yu-Jou</strong>, but most people call me{" "}
				<strong>Nicole</strong>. I'm a{" "}
				<strong>frontend developer and creative technologist</strong>{" "}
				from <strong>Taiwan</strong>, now based in{" "}
				<strong>Barcelona</strong>.
			</p>
			<p>
				Before my Master's I spent <strong>7 years</strong> shipping
				websites for <strong>MiTAC, BenQ and Supermicro</strong>. These
				days I build <strong>AI products</strong> and play with{" "}
				<strong>creative code</strong>, and I polish things until they
				feel good to use.
			</p>
		</>
	),
	industry: (
		<>
			<h2 id="dialog-title">Industry</h2>
			<p>
				7 years of frontend work on brand and corporate websites, before
				my Master's.
			</p>
			<ol className="dialog__jobs">
				<li>
					<p className="dialog__when">Sep 2022 – Aug 2025</p>
					<h3>
						Supermicro <small>Web Developer</small>
					</h3>
					<p>
						Built the public SEO Glossary in Drupal and Twig, and
						turned requests from different departments into live,
						cross-device pages.
					</p>
					<a
						className="dialog__visit"
						href="https://www.supermicro.com/en/glossary"
						target="_blank"
						rel="noopener noreferrer"
					>
						See the glossary <span aria-hidden="true">↗</span>
					</a>
				</li>
				<li>
					<p className="dialog__when">Apr 2020 – Aug 2022</p>
					<h3>
						BenQ <small>Frontend Web Developer</small>
					</h3>
					<p>
						Led phase one of the B2C website revamp in Vue and AEM,
						with motion in GSAP, and improved Web Vitals and SEO.
					</p>
					<a
						className="dialog__visit"
						href="https://www.benq.com/en-us/index.html"
						target="_blank"
						rel="noopener noreferrer"
					>
						benq.com <span aria-hidden="true">↗</span>
					</a>
				</li>
				<li>
					<p className="dialog__when">Aug 2018 – Mar 2020</p>
					<h3>
						MiTAC <small>Frontend Web Developer</small>
					</h3>
					<p>
						Built responsive websites for several brands, plus email
						newsletters for different countries and regions.
					</p>
				</li>
			</ol>
			<div className="dialog__actions">
				<a
					className="btn"
					href="/assets/YuJouYang_CV.pdf"
					target="_blank"
					rel="noopener noreferrer"
				>
					Full CV (PDF) ↗
				</a>
			</div>
		</>
	),
	resume: (
		<>
			<h2 id="dialog-title">Résumé</h2>
			<p>
				<strong>Frontend developer and creative technologist.</strong>{" "}
				<strong>7 years</strong> of production websites, plus a{" "}
				<strong>Master's thesis</strong> on agentic retail.
			</p>
			<p>
				Based in <strong>Barcelona</strong>, open to{" "}
				<strong>remote and relocation</strong>.
			</p>
			<div className="dialog__actions">
				<a
					className="btn btn--yellow"
					href="/assets/YuJouYang_CV.pdf"
					target="_blank"
					rel="noopener noreferrer"
				>
					Open my CV (PDF) ↗
				</a>
				<a
					className="btn"
					href="https://github.com/nicoleyj"
					target="_blank"
					rel="noopener noreferrer"
				>
					GitHub ↗
				</a>
			</div>
		</>
	),
	toolkit: (
		<>
			<h2 id="dialog-title">Toolkit</h2>
			<p>
				<strong>Vue, JavaScript, SCSS, AEM and Drupal/Twig</strong> from
				7 years of client and in-house websites.{" "}
				<strong>
					React, Next.js, TypeScript, Three.js, GSAP and p5.js
				</strong>{" "}
				in my recent projects. <strong>Figma</strong> for design, and{" "}
				<strong>Claude</strong> as my coding partner.
			</p>
		</>
	),
	offscreen: (
		<>
			<h2 id="dialog-title">Off-screen</h2>
			<ol className="dialog__jobs">
				<li>
					<p className="dialog__when">Apr 2026</p>
					<h3>
						Student Volunteer at CHI 2026{" "}
						<small>ACM SIGCHI, Barcelona</small>
					</h3>
					<p>
						Conference operations and attendee logistics at a top
						HCI conference.
					</p>
				</li>
				<li>
					<p className="dialog__when">Oct 2017</p>
					<h3>
						Renovation work camp{" "}
						<small>Vereinigung Junger Freiwilliger, Berlin</small>
					</h3>
					<p>Renovation work with an international team.</p>
				</li>
				<li>
					<p className="dialog__when">Jun – Jul 2014</p>
					<h3>
						Archaeology fieldwork <small>Turó de Montgròs</small>
					</h3>
					<p>
						Fieldwork on the Roman remains at the Fortificació
						ibèrica de Montgròs.
					</p>
				</li>
			</ol>
			<p className="dialog__langs">
				<b>Languages</b> Chinese (native), English (proficient), Spanish
				(intermediate).
			</p>
		</>
	),
	learning: (
		<>
			<h2 id="dialog-title">Learning</h2>
			<ol className="dialog__jobs">
				<li>
					<p className="dialog__when">2025 – 2026</p>
					<h3>
						Master's in Cognitive Systems and Interactive Media{" "}
						<small>Universitat Pompeu Fabra, Barcelona</small>
					</h3>
					<p>
						My thesis was <a href="/projects/trace/">TRACE</a>, an
						AI shopping agent that asks before it pays.
					</p>
				</li>
				<li>
					<p className="dialog__when">2012 – 2016</p>
					<h3>
						Bachelor's in Computer Science and Information
						Engineering <small>Tamkang University, Taiwan</small>
					</h3>
				</li>
				<li>
					<p className="dialog__when">Online</p>
					<h3>
						NYUx MicroMasters in Integrated Digital Media{" "}
						<small>edX</small>
					</h3>
				</li>
			</ol>
		</>
	),
};
