import CaseNav from "./components/CaseNav";
import CaseHero from "./components/CaseHero";
import CaseMeta from "./components/CaseMeta";
import CaseEnd from "./components/CaseEnd";

export default function CaseStudy() {
	return (
		<>
			<CaseNav />
			<main id="top">
				<CaseHero />
				<CaseMeta />
				{/* 7b: the nine sections go here */}
				<CaseEnd />
			</main>
		</>
	);
}
