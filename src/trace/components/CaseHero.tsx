export default function CaseHero() {
	return (
		<section className="cs-hero">
			<div className="cs-hero__text">
				<a className="cs-back" href="/">
					← Back home
				</a>
				<p className="cs-kicker">MASTER'S THESIS · 2025–2026</p>
				<h1 className="cs-hero__title">TRACE</h1>
				<p className="cs-hero__tagline">Agentic retail, end to end.</p>
				<p className="cs-hero__lead">
					A conversational shopping system that joins GPT-4o, RFID
					inventory and the Universal Commerce Protocol. You describe
					what you want, it finds what is physically on the shelf, and
					nothing is bought until you say so.
				</p>
				<div className="cs-actions">
					<a
						className="btn btn--yellow"
						href="https://trace-frontend-app.vercel.app"
						target="_blank"
						rel="noopener noreferrer"
					>
						Try the live demo ↗
					</a>
					<a className="btn" href="#problem">
						Read the case study ↓
					</a>
				</div>
			</div>
			<figure className="cs-hero__shot">
				<img
					src="/assets/trace.jpg"
					alt="The TRACE chat interface asking 'What are you looking for?'"
					width="1000"
					height="568"
				/>
				<figcaption className="cs-badge">
					<span className="cs-badge__dot" aria-hidden="true"></span>
					<b>EPC verified</b> Shelf B-04 · RFID-UHF
				</figcaption>
			</figure>
		</section>
	);
}
