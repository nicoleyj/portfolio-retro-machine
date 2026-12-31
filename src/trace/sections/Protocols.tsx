import Section from "../components/Section";

export default function Protocols() {
	return (
		<Section
			id="protocols"
			title="ACP vs UCP vs MCP"
			intro="TRACE can sit under any of the three agentic protocols. Each changes who can talk to it and how much of the design survives."
		>
			<div
				className="cs-table-wrap"
				tabIndex={0}
				role="region"
				aria-label="Protocol comparison table"
			>
				<table className="cs-table">
					<thead>
						<tr>
							<th scope="col">Compared</th>
							<th scope="col">
								ACP<small>OpenAI + Stripe · late 2025</small>
							</th>
							<th scope="col" className="is-pick">
								UCP<small>Google + Shopify · Jan 2026</small>
								<span className="cs-pick">TRACE today</span>
							</th>
							<th scope="col">
								MCP<small>Anthropic · Linux Foundation</small>
							</th>
						</tr>
					</thead>
					<tbody>
						<tr>
							<th scope="row">Discovery</th>
							<td>Platform-mediated by OpenAI</td>
							<td className="is-pick">
								Decentralised via <code>/.well-known/ucp</code>
							</td>
							<td>Client config or MCP Registry</td>
						</tr>
						<tr>
							<th scope="row">Who connects</th>
							<td>ChatGPT only</td>
							<td className="is-pick">
								Any UCP-compatible agent
							</td>
							<td>Any MCP client: Claude, ChatGPT, Cursor</td>
						</tr>
						<tr>
							<th scope="row">Payment</th>
							<td>Stripe SharedPaymentToken, mandatory</td>
							<td className="is-pick">
								Google Pay, Shop Pay, any PSP
							</td>
							<td>Out of scope</td>
						</tr>
						<tr>
							<th scope="row">Extensions</th>
							<td>No custom mechanism</td>
							<td className="is-pick">
								Reverse-domain namespace
							</td>
							<td>Custom tools and resources</td>
						</tr>
						<tr>
							<th scope="row">Human in the loop</th>
							<td>Not natively supported</td>
							<td className="is-pick">Via a custom extension</td>
							<td>Native elicitation</td>
						</tr>
						<tr className="is-verdict">
							<th scope="row">Verdict</th>
							<td>An OpenAI-dependent shop.</td>
							<td className="is-pick">
								An open, self-sovereign backend.
							</td>
							<td>Infrastructure for any AI.</td>
						</tr>
					</tbody>
				</table>
			</div>
		</Section>
	);
}
