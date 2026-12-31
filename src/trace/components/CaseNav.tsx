import { CONTACT_URL } from "../../data/site";

export default function CaseNav() {
	return (
		<header className="nav">
			<a
				className="nav__logo"
				href="/"
				aria-label="Yu-Jou (Nicole) Yang, home"
			>
				<img src="/assets/logo.svg" alt="" width="64" height="40" />
			</a>
			<nav className="nav__links" aria-label="Main">
				<a href="/">Home</a>
				<a href="#problem">Case study</a>
				<a
					href="/assets/YuJouYang_CV.pdf"
					target="_blank"
					rel="noopener noreferrer"
				>
					Résumé
				</a>
			</nav>
			<a
				className="nav__talk"
				href={CONTACT_URL}
				target="_blank"
				rel="noopener noreferrer"
			>
				Let's Talk <span aria-hidden="true">↗</span>
			</a>
		</header>
	);
}
