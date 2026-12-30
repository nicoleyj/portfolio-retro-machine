import type { DialogId } from "./dialogs";
import { CONTACT_URL } from "./site";

export type KeyColor = "charcoal" | "cream" | "coral";

export type KeyData = {
	letter: string; // the key you type, lower case
	cap: string; // the small caption printed on the key
	name: string; // the name shown on the screen
	desc: string; // the line shown under it
	label: string; // what screen readers say
	color: KeyColor;
	pos: { x: number; y: number; w: number; h: number };
	dialog?: DialogId; // opens this pop-up…
	href?: string; // …or jumps to this link
	wide?: boolean; // the big "Let's talk" key
};

export const KEYS: KeyData[] = [
	{
		letter: "p",
		cap: "Projects",
		name: "Projects",
		desc: "TRACE, particles, a colour wheel.",
		label: "P, Projects: open selected work",
		color: "charcoal",
		pos: { x: 323, y: 712, w: 146, h: 92 },
		dialog: "work",
	},
	{
		letter: "o",
		cap: "Origin story",
		name: "Origin story",
		desc: "Taiwan to Barcelona, 7 years of web.",
		label: "O, Origin story: open about",
		color: "cream",
		pos: { x: 491, y: 736, w: 146, h: 92 },
		dialog: "about",
	},
	{
		letter: "r",
		cap: "Résumé",
		name: "Résumé",
		desc: "My CV, one click away.",
		label: "R, Résumé: open résumé",
		color: "coral",
		pos: { x: 658, y: 760, w: 146, h: 92 },
		dialog: "resume",
	},
	{
		letter: "t",
		cap: "Toolkit",
		name: "Toolkit",
		desc: "React, Next.js, Three.js, GSAP.",
		label: "T, Toolkit: open toolkit",
		color: "cream",
		pos: { x: 825, y: 785, w: 146, h: 92 },
		dialog: "toolkit",
	},
	{
		letter: "f",
		cap: "Featured",
		name: "Featured: TRACE",
		desc: "An AI agent that asks before it pays.",
		label: "F, Featured: jump to the TRACE project",
		color: "charcoal",
		pos: { x: 990, y: 810, w: 146, h: 92 },
		href: "#featured",
	},
	{
		letter: "o",
		cap: "Off-screen",
		name: "Off-screen",
		desc: "Volunteering, a dig, three languages.",
		label: "O, Off-screen: open life outside work",
		color: "cream",
		pos: { x: 240, y: 830, w: 150, h: 98 },
		dialog: "offscreen",
	},
	{
		letter: "l",
		cap: "Learning",
		name: "Learning",
		desc: "A Master's in Barcelona, CS in Taiwan.",
		label: "L, Learning: open education",
		color: "coral",
		pos: { x: 413, y: 861, w: 150, h: 98 },
		dialog: "learning",
	},
	{
		letter: "i",
		cap: "Industry",
		name: "Industry",
		desc: "7 years of brand and corporate websites.",
		label: "I, Industry: open work history",
		color: "cream",
		pos: { x: 587, y: 890, w: 150, h: 98 },
		dialog: "industry",
	},
	{
		letter: "o",
		cap: "Let's talk",
		name: "Let's talk",
		desc: "Say hi on LinkedIn.",
		label: "O, Let's talk on LinkedIn (opens in a new tab)",
		color: "charcoal",
		pos: { x: 848, y: 939, w: 304, h: 110 },
		href: CONTACT_URL,
		wide: true,
	},
];
