import Section from "../components/Section";

export default function Architecture() {
	return (
		<Section
			id="architecture"
			title={
				<>
					Three independent <em>layers</em>
				</>
			}
			intro="Each layer can be understood and evaluated on its own. The protocol only touches the bottom one, so swapping the calling agent never changes the AI or the inventory logic."
		>
			<div className="cs-grid cs-grid--3">
				<article className="cs-card">
					<p className="cs-card__label">LAYER 1</p>
					<h3 className="cs-card__title">AI</h3>
					<p>
						GPT-4o reads the request, decides which tool to call and
						drives the conversation. LangChain runs the tool-use
						loop.
					</p>
					<ul className="cs-chips">
						<li>GPT-4o</li>
						<li>LangChain</li>
						<li>
							<code>search_products</code>
						</li>
						<li>
							<code>place_order</code>
						</li>
					</ul>
				</article>
				<article className="cs-card">
					<p className="cs-card__label">LAYER 2</p>
					<h3 className="cs-card__title">IoT + RAG</h3>
					<p>
						Semantic retrieval over the whole catalogue, then a
						physical check that the chosen item has an EPC on a
						shelf.
					</p>
					<ul className="cs-chips">
						<li>text-embedding-3-small</li>
						<li>MemoryVectorStore</li>
						<li>EPC / RFID</li>
					</ul>
				</article>
				<article className="cs-card">
					<p className="cs-card__label">LAYER 3</p>
					<h3 className="cs-card__title">UCP transaction</h3>
					<p>
						Standardised agentic checkout. Any UCP-compatible agent
						can discover and buy here without platform approval.
					</p>
					<ul className="cs-chips">
						<li>
							<code>/.well-known/ucp</code>
						</li>
						<li>
							<code>/checkouts</code>
						</li>
						<li>
							<code>/orders/:id</code>
						</li>
						<li>
							<code>com.trace.*</code>
						</li>
					</ul>
				</article>
			</div>
			<p className="cs-tape">
				<b>
					Layers 1 and 2 are unchanged, whichever agent calls TRACE.
				</b>{" "}
				Any UCP agent: Gemini, Copilot or a custom agent.
			</p>
		</Section>
	);
}
