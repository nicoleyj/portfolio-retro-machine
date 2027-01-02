// The quotes from my previous portfolio's homepage. One is picked per visit,
// from the current time of day plus a few that fit any time.

type Slot = "morning" | "afternoon" | "evening" | "any";

const QUOTES: Record<Slot, string[]> = {
	morning: [
		"Good morning :)\nCoffee first,\nthen commit",
		"Buenos días :)\nEl café es\nmi framework",
		"Bon dia :)\nPrimer el cafè",
	],
	afternoon: [
		"Good afternoon...\nstill debugging!",
		"Buenas tardes...\nel mismo bug,\notra vez",
		"Bona tarda...\nencara aquest bug",
	],
	evening: [
		"Good evening!\nJust one more\ncommit",
		"Buenas noches!\nUn commit más,\nlo juro",
		"Bon vespre!\nUn commit més,\nou promet",
	],
	any: [
		"Code\nCreate\nExplore",
		"New Language\nSame Curiosity",
		'"It works on\nmy machine :)"',
		"Code,\nCoffee,\nRepeat",
	],
};

function slotFor(hour: number): Slot {
	if (hour >= 6 && hour < 12) return "morning";
	if (hour >= 12 && hour < 18) return "afternoon";
	return "evening";
}

export function pickQuote(date = new Date()): string {
	const pool = [...QUOTES[slotFor(date.getHours())], ...QUOTES.any];
	return pool[Math.floor(Math.random() * pool.length)];
}
