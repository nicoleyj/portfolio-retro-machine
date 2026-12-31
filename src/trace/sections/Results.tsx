import Section from "../components/Section";

export default function Results() {
	return (
		<Section
			id="results"
			title={
				<>
					What the evaluation <em>showed</em>
				</>
			}
			intro="Two-level testing against validity conditions defined before testing: Postman-driven API sequences, plus the full user-facing flow."
		>
			<div className="cs-grid cs-grid--3">
				<div className="cs-stat">
					<b>3/3</b>
					<span>Hypotheses validated</span>
				</div>
				<div className="cs-stat">
					<b>13/15</b>
					<span>Conversation scenarios passed fully</span>
				</div>
				<div className="cs-stat">
					<b>15/15</b>
					<span>Functional checklist areas passed</span>
				</div>
			</div>
			<p className="cs-note cs-note--wide">
				Two scenarios passed only partially: open-ended, emotional
				queries like "treat myself to something nice" didn't map cleanly
				to product embeddings. See <a href="#limits">Limits</a>.
			</p>
		</Section>
	);
}
