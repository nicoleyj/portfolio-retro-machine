import Section from "../components/Section";

export default function Api() {
	return (
		<Section
			id="api"
			title={
				<>
					A seller backend <em>any</em> agent can call
				</>
			}
			intro="Discovery, catalogue, checkout and the full post-purchase lifecycle, all over plain REST."
		>
			<div className="cs-api">
				<div className="cs-card">
					<p className="cs-card__label">DISCOVERY &amp; CATALOGUE</p>
					<ul className="cs-routes">
						<li>
							<i>GET</i>
							<code>/.well-known/ucp</code>
							<span>Capabilities</span>
						</li>
						<li>
							<i>GET</i>
							<code>/products/:id</code>
							<span>Product + EPC status</span>
						</li>
						<li>
							<i className="post">POST</i>
							<code>/trace/chat</code>
							<span>GPT-4o agent</span>
						</li>
					</ul>
					<p className="cs-card__label">CHECKOUT</p>
					<ul className="cs-routes">
						<li>
							<i className="post">POST</i>
							<code>/checkouts</code>
							<span>Create session</span>
						</li>
						<li>
							<i className="post">POST</i>
							<code>/checkouts/:id/complete</code>
							<span>After authorization</span>
						</li>
						<li>
							<i className="del">DELETE</i>
							<code>/checkouts/:id</code>
							<span>Cancel</span>
						</li>
					</ul>
					<p className="cs-card__label">ORDERS</p>
					<ul className="cs-routes">
						<li>
							<i className="post">POST</i>
							<code>/orders/:id/fulfill</code>
							<span>Mock carrier</span>
						</li>
						<li>
							<i>GET</i>
							<code>/orders/:id/tracking</code>
							<span>Event timeline</span>
						</li>
						<li>
							<i className="post">POST</i>
							<code>/orders/:id/return</code>
							<span>Return label</span>
						</li>
					</ul>
				</div>
				<div className="cs-card cs-card--code">
					<p className="cs-card__label">POST /CHECKOUTS · RESPONSE</p>
					<pre className="cs-code">
						<code>{`{
  "id": "cs_1773094023975",
  "status": "ready_for_complete",
  "currency": "eur",
  "totals": [{ "type": "total", "amount": 1999 }],
  "com.trace.epc_verification": {
    "verified": true,
    "location": "Shelf B-04"
  },
  "com.trace.human_guardrail": {
    "required": true,
    "status": "pending_authorization"
  }
}`}</code>
					</pre>
				</div>
			</div>
		</Section>
	);
}
