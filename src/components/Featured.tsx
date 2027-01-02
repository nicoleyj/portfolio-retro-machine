export default function Featured() {
	return (
		// Featured project: TRACE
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
					Tell it what you want in your own words. It finds the item,
					checks the RFID-tagged inventory, and waits for your OK
					before any money moves.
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
						Try the live demo <span aria-hidden="true">↗</span>
					</a>
					<a className="btn" href="/projects/trace/">
						Read the case study <span aria-hidden="true">→</span>
					</a>
				</div>
				<p className="featured__meta">
					Master's thesis, 2025–26. Next.js, Express, GPT-4o,
					LangChain. Designed and built solo, with Claude as coding
					partner.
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
	);
}
