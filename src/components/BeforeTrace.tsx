export default function BeforeTrace() {
	return (
		// Before TRACE: industry work, so the 7 years are visible without opening a pop-up
		<section className="shipped reveal" aria-labelledby="shipped-title">
			<h2 className="shipped__label" id="shipped-title">
				Before TRACE
			</h2>
			<ul className="shipped__list">
				<li className="shipped__card">
					<p className="shipped__when">Supermicro · 2022–2025</p>
					<h3 className="shipped__title">Public SEO Glossary</h3>
					<p className="shipped__tech">Drupal · Twig</p>
					<a
						className="shipped__link"
						href="https://www.supermicro.com/en/glossary"
						target="_blank"
						rel="noopener noreferrer"
					>
						See it live <span aria-hidden="true">↗</span>
					</a>
				</li>
				<li className="shipped__card">
					<p className="shipped__when">BenQ · 2020–2022</p>
					<h3 className="shipped__title">
						B2C website revamp, phase one
					</h3>
					<p className="shipped__tech">Vue · AEM · GSAP</p>
					<a
						className="shipped__link"
						href="https://www.benq.com/en-us/index.html"
						target="_blank"
						rel="noopener noreferrer"
					>
						benq.com <span aria-hidden="true">↗</span>
					</a>
				</li>
			</ul>
		</section>
	);
}
