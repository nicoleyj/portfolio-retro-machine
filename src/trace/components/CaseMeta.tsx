import { SECTIONS } from "../data/sections";

export default function CaseMeta() {
	return (
		<section className="cs-wrap">
			<dl className="cs-meta">
				<div>
					<dt>Type</dt>
					<dd>Master's thesis prototype</dd>
				</div>
				<div>
					<dt>Timeline</dt>
					<dd>2025–2026</dd>
				</div>
				<div>
					<dt>Role</dt>
					<dd>
						Designed and built solo, with Claude as coding partner
					</dd>
				</div>
				<div>
					<dt>Stack</dt>
					<dd>Next.js · Express · GPT-4o · LangChain · Stripe</dd>
				</div>
				<div>
					<dt>Status</dt>
					<dd>
						<span className="cs-live" aria-hidden="true"></span>Live
						· Vercel + Railway
					</dd>
				</div>
			</dl>

			{/* Built from the one list of sections, so the links always match the sections */}
			<nav className="cs-toc" aria-label="On this page">
				{SECTIONS.map((s) => (
					<a key={s.id} href={`#${s.id}`}>
						{s.toc}
					</a>
				))}
			</nav>
		</section>
	);
}
