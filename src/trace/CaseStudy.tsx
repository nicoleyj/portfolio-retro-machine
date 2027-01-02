import CaseNav from "./components/CaseNav";
import CaseHero from "./components/CaseHero";
import CaseMeta from "./components/CaseMeta";
import CaseEnd from "./components/CaseEnd";
import Problem from "./sections/Problem";
import Architecture from "./sections/Architecture";
import Flow from "./sections/Flow";
import Extensions from "./sections/Extensions";
import Protocols from "./sections/Protocols";
import Results from "./sections/Results";
import Api from "./sections/Api";
import Code from "./sections/Code";
import Limits from "./sections/Limits";

export default function CaseStudy() {
	return (
		<>
			<CaseNav />
			<main id="top">
				<CaseHero />
				<CaseMeta />
				<Problem />
				<Architecture />
				<Flow />
				<Extensions />
				<Protocols />
				<Results />
				<Api />
				<Code />
				<Limits />
				<CaseEnd />
			</main>
		</>
	);
}
