export type CaseSection = {
	id: string; // the #anchor, e.g. "problem"
	toc: string; // name in the table of contents
	kicker: string; // label above the heading, without the number
};

export const SECTIONS = [
	{ id: "problem", toc: "Problem", kicker: "THE PROBLEM" },
	{ id: "architecture", toc: "Architecture", kicker: "ARCHITECTURE" },
	{ id: "flow", toc: "Purchase flow", kicker: "PURCHASE FLOW" },
	{ id: "extensions", toc: "Extensions", kicker: "PROTOCOL EXTENSIONS" },
	{ id: "protocols", toc: "Protocols", kicker: "CHOOSING A PROTOCOL" },
	{ id: "results", toc: "Results", kicker: "RESULTS" },
	{ id: "api", toc: "API", kicker: "API SNAPSHOT" },
	{ id: "code", toc: "Code", kicker: "UNDER THE HOOD" },
	{ id: "limits", toc: "Limits & next", kicker: "LIMITS & NEXT STEPS" },
] as const satisfies readonly CaseSection[];

export type SectionId = (typeof SECTIONS)[number]["id"];
