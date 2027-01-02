import type { MouseEvent } from "react";
import type { DialogId } from "../data/dialogs";
import { CONTACT_URL } from "../data/site";

type NavProps = { onOpen: (id: DialogId) => void };

// Scroll to the very top without adding "#top" to the address. A real href
// ("/") is kept so the link still works with a middle click or without JS.
function backToTop(e: MouseEvent<HTMLAnchorElement>) {
	e.preventDefault();
	window.scrollTo({ top: 0 });
	if (location.hash) history.replaceState(null, "", location.pathname);
}

export default function Nav({ onOpen }: NavProps) {
	return (
		// Navigation
		<header className="nav">
			<a
				className="nav__logo"
				href="/"
				aria-label="Yu-Jou (Nicole) Yang, back to the top"
				onClick={backToTop}
			>
				<img src="/assets/logo.svg" alt="" width="64" height="40" />
			</a>
			<nav className="nav__links" aria-label="Main">
				<button type="button" onClick={() => onOpen("work")}>
					Work
				</button>
				<button type="button" onClick={() => onOpen("about")}>
					About
				</button>
				<a href="/projects/trace/">Case study</a>
				<button type="button" onClick={() => onOpen("resume")}>
					Résumé
				</button>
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
