import Section from "../components/Section";

export default function Limits() {
	return (
		<Section
			id="limits"
			title={
				<>
					What it doesn't do <em>yet</em>
				</>
			}
			intro="TRACE is a research prototype. These are the known edges and where I would take it next."
		>
			<div className="cs-grid cs-grid--2">
				<article className="cs-card">
					<p className="cs-card__label">KNOWN LIMITATIONS</p>
					<ul className="cs-points">
						<li>
							<b>Fulfilment is mocked.</b> Real carrier APIs need
							a business contract and have no public sandbox.
						</li>
						<li>
							<b>EPC checks the database,</b> not a live RFID
							reader.
						</li>
						<li>
							<b>The vector index lives in memory.</b> It is
							rebuilt at every boot and would not scale to
							millions of SKUs.
						</li>
					</ul>
				</article>
				<article className="cs-card">
					<p className="cs-card__label">FUTURE WORK</p>
					<ul className="cs-points">
						<li>
							Live RFID integration behind{" "}
							<code>GET /trace/epc/:epc</code>.
						</li>
						<li>
							A real vector database such as pgvector, Pinecone or
							Weaviate. The retrieval logic stays the same.
						</li>
						<li>
							TRACE as an MCP server, with the guardrail mapped
							onto MCP elicitation.
						</li>
					</ul>
				</article>
			</div>
		</Section>
	);
}
