import { useEffect } from "react";

// Fades in every .reveal element the first time it scrolls into view.
// The hiding class goes on <html> only here, so without JavaScript
// (or with reduced motion) everything is simply visible.
export function useReveal() {
	useEffect(() => {
		const els = document.querySelectorAll(".reveal");
		if (!els.length || !("IntersectionObserver" in window)) return;
		if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;

		const root = document.documentElement;
		root.classList.add("reveal-on");
		const io = new IntersectionObserver(
			(entries) => {
				for (const entry of entries) {
					if (!entry.isIntersecting) continue;
					entry.target.classList.add("is-in");
					io.unobserve(entry.target); // once is enough
				}
			},
			{ threshold: 0.15, rootMargin: "0px 0px -8% 0px" },
		);
		els.forEach((el) => io.observe(el));

		return () => {
			io.disconnect();
			root.classList.remove("reveal-on");
		};
	}, []);
}
