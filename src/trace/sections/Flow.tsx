import Section from "../components/Section";

export default function Flow() {
	return (
		<Section
			id="flow"
			title={
				<>
					From one sentence to a <em>verified</em> purchase
				</>
			}
			intro="Five steps, and the last one belongs to the human."
		>
			<ol className="cs-steps">
				<li>
					<b>1</b>
					<h3>Discover</h3>
					<code>search_products</code>
					<p>
						Semantic search returns the top three matches as product
						cards.
					</p>
				</li>
				<li>
					<b>2</b>
					<h3>Place order</h3>
					<code>place_order</code>
					<p>
						The agent looks up product, colour and size, and gets
						the EPC.
					</p>
				</li>
				<li>
					<b>3</b>
					<h3>Verify</h3>
					<code>GET /trace/epc/:epc</code>
					<p>
						The EPC is checked against inventory. Unverified means
						no checkout.
					</p>
				</li>
				<li>
					<b>4</b>
					<h3>Open session</h3>
					<code>POST /checkouts</code>
					<p>
						A UCP checkout session is created with the verification
						embedded.
					</p>
				</li>
				<li className="is-human">
					<b>5</b>
					<h3>Authorize</h3>
					<code>POST /checkouts/:id/complete</code>
					<p>Only after the person clicks Authorize &amp; Pay.</p>
				</li>
			</ol>

			<div className="cs-split">
				<div>
					<h3 className="cs-h3">
						The guardrail is a checkpoint in the protocol, not a UI
						nicety
					</h3>
					<ul className="cs-points">
						<li>
							<b>Nothing completes without a human.</b> The
							backend does not call complete until the
							GuardrailCard is authorised.
						</li>
						<li>
							<b>Every exit is clean.</b> Cancel, or abandoning
							the chat, both call{" "}
							<code>DELETE /checkouts/:id</code>.
						</li>
						<li>
							<b>Inaction is safe.</b> An ignored session expires.
							No charge, no order.
						</li>
					</ul>
				</div>

				{/* GuardrailCard mock */}
				<figure className="guard" aria-label="Example GuardrailCard">
					<p className="guard__kicker">
						REVIEW YOUR ORDER <code>com.trace.human_guardrail</code>
					</p>
					<p className="guard__name">CALM LOW PRICE SWEATER</p>
					<p className="guard__meta">
						White/Black · Size 170 <b>19.99 EUR</b>
					</p>
					<p className="guard__epc">
						<span
							className="cs-badge__dot"
							aria-hidden="true"
						></span>
						<b>EPC verified</b> Shelf B-04 · RFID-UHF
						<br />
						<code>303ac8e9c1745419d8b6347b</code>
					</p>
					<p className="guard__ids">
						Session cs_1773094023975 · Order ORD-1773094023999
					</p>
					<div className="guard__pay">
						<span>Card</span>
						<span>Apple Pay</span>
						<span>Google Pay</span>
					</div>
					<div className="guard__actions">
						<span className="guard__ok">Authorize &amp; Pay</span>
						<span className="guard__cancel">Cancel</span>
					</div>
					<figcaption>GuardrailCard</figcaption>
				</figure>
			</div>
		</Section>
	);
}
