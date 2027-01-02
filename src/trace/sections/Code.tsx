import Section from "../components/Section";
import CodeBlock from "../components/CodeBlock";
import { SNIPPETS } from "../data/snippets";

export default function Code() {
	return (
		<Section
			id="code"
			title={
				<>
					How the frontend keeps the <em>human</em> in charge
				</>
			}
			intro={
				<>
					Three short excerpts from the TRACE frontend (Next.js +
					TypeScript). The full repo is private because of the product
					data. Happy to walk through it in an interview.{" "}
					<span className="cs-mark-key">Highlighted lines</span> are
					the ones that make each point.
				</>
			}
		>
			<ol className="cs-snips">
				<li className="cs-snip">
					<div className="cs-snip__text">
						<p className="cs-snip__num">01</p>
						<h3 className="cs-h3">Charge only after a yes</h3>
						<p>
							Stripe only confirms the payment when the shopper
							clicks Authorize &amp; Pay, and the order is
							confirmed only if the payment actually succeeded. A
							failed card shows an error and leaves the order
							open.
						</p>
					</div>
					<CodeBlock snippet={SNIPPETS[0]} />
				</li>
				<li className="cs-snip">
					<div className="cs-snip__text">
						<p className="cs-snip__num">02</p>
						<h3 className="cs-h3">One status, one card</h3>
						<p>
							A single <code>order.status</code> decides the
							card's label, colours and actions, so the card can
							never show a mismatched state. Shortened: the banner
							markup and style strings are cut.
						</p>
					</div>
					<CodeBlock snippet={SNIPPETS[1]} />
				</li>
				<li className="cs-snip">
					<div className="cs-snip__text">
						<p className="cs-snip__num">03</p>
						<h3 className="cs-h3">Every exit is clean</h3>
						<p>
							Starting a new chat with an unpaid order asks first,
							and confirming cancels the checkout on the server
							with <code>DELETE /checkouts/:id</code>. Nothing is
							left half-bought.
						</p>
					</div>
					<CodeBlock snippet={SNIPPETS[2]} />
				</li>
			</ol>
		</Section>
	);
}
