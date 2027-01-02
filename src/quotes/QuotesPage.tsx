import { useState } from "react";
import Scene from "./Scene";
import { pickQuote } from "./quotes";

const prefersStill = () =>
	matchMedia("(prefers-reduced-motion: reduce)").matches;

export default function QuotesPage() {
	// Picked once per visit, so it doesn't change while you look at it.
	const [quote] = useState(pickQuote);
	const [still] = useState(prefersStill);

	return (
		<main className="q">
			<Scene quote={quote} still={still} />

			<a className="q-back" href="/">
				← Back home
			</a>

			<div className="q-caption">
				<p className="q-kicker">PREVIOUS PORTFOLIO · 2026</p>
				<h1 className="q-title">3D Quotes</h1>
				<p className="q-lead">
					The homepage of my previous portfolio. A quote picked for
					the time of day, in English, Spanish or Catalan, floating
					among 140 spinning shapes.
				</p>
				<p className="q-how">
					<span className="q-how--mouse">
						Move the mouse · drag to orbit · scroll to zoom
					</span>
					<span className="q-how--touch">
						Drag to orbit · pinch to zoom
					</span>
				</p>
				<p className="q-meta">React Three Fiber · drei · matcap</p>
			</div>

			{/* The 3D text can't be read by screen readers, so say it here too. */}
			<p className="q-sr">Today's quote: {quote.replace(/\n/g, " ")}</p>
		</main>
	);
}
