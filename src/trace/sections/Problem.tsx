import Section from "../components/Section";

export default function Problem() {
	return (
		<Section
			id="problem"
			title={
				<>
					Agents can browse. They can't yet <em>verify</em> or earn{" "}
					<em>trust</em>.
				</>
			}
			intro="Today's commerce protocols let an AI place an order. They say nothing about whether the item exists, or whether the person wants it. TRACE closes three gaps."
		>
			<div className="cs-grid cs-grid--3">
				<article className="cs-card">
					<p className="cs-card__label">GAP 01</p>
					<h3 className="cs-card__title">Discovery</h3>
					<p>
						Storefronts are built for humans, so an agent can't turn
						an abstract intent into one specific SKU.
					</p>
					<p className="cs-answer">
						<span>TRACE's answer</span> RAG · vector search
					</p>
				</article>
				<article className="cs-card">
					<p className="cs-card__label">GAP 02</p>
					<h3 className="cs-card__title">Physical stock</h3>
					<p>
						Protocols reason about logical inventory. Nothing checks
						that the item is actually on the shelf.
					</p>
					<p className="cs-answer">
						<span>TRACE's answer</span> EPC / RFID verification
					</p>
				</article>
				<article className="cs-card">
					<p className="cs-card__label">GAP 03</p>
					<h3 className="cs-card__title">Trust</h3>
					<p>
						People won't hand a financial decision to a process they
						can't see.
					</p>
					<p className="cs-answer">
						<span>TRACE's answer</span> Human-in-the-loop guardrail
					</p>
				</article>
			</div>
		</Section>
	);
}
