import Section from "../components/Section";

export default function Extensions() {
	return (
		<Section
			id="extensions"
			title={
				<>
					Two additions to UCP, <em>nothing</em> removed
				</>
			}
			intro={
				<>
					Custom fields live under the reverse-domain namespace{" "}
					<code>com.trace.*</code>. A standard UCP agent ignores what
					it does not know, so compliance holds by design.
				</>
			}
		>
			<div className="cs-grid cs-grid--2">
				<article className="cs-card">
					<h3 className="cs-card__title cs-mono">
						com.trace.epc_verification
					</h3>
					<p>
						Grounds the digital transaction in physical inventory.
					</p>
					<pre className="cs-code">
						<code>{`"com.trace.epc_verification": {
  "epc": "303ac8e9c1745419d8b6347b",
  "verified": true,
  "location": "Shelf B-04",
  "signal": "RFID-UHF",
  "lastSeen": "2026-03-19T14:33:09Z"
}`}</code>
					</pre>
					<p className="cs-note">
						Embedded in every checkout session and in{" "}
						<code>GET /products/:id</code>.
					</p>
				</article>
				<article className="cs-card">
					<h3 className="cs-card__title cs-mono">
						com.trace.human_guardrail
					</h3>
					<p>
						Requires explicit human authorization before the sale
						completes.
					</p>
					<pre className="cs-code">
						<code>{`"com.trace.human_guardrail": {
  "required": true,
  "status": "pending_authorization"
}

// after the person authorizes
"status": "authorized"`}</code>
					</pre>
					<p className="cs-note">
						Standard UCP lets an agent call complete on its own.
						This puts a person in the way.
					</p>
				</article>
			</div>
		</Section>
	);
}
