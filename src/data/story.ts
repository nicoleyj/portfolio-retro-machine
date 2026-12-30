export type ScreenText = { tag: string; head: string; detail: string };

export const STORY: ScreenText[] = [
	{
		tag: "HELLO",
		head: "Hi, I'm Yu-Jou.",
		detail: "Most people call me Nicole.",
	},
	{
		tag: "ABOUT",
		head: "I build AI products.",
		detail: "Frontend developer in Barcelona.",
	},
	{
		tag: "WORK",
		head: "7 years shipping.",
		detail: "Websites for BenQ and Supermicro.",
	},
	{
		tag: "PROJECT",
		head: "Project: TRACE",
		detail: "An AI agent that checks the shelf.",
	},
	{
		tag: "PROJECT",
		head: "Project: This one",
		detail: "A retro machine that types my story.",
	},
	{
		tag: "PROCESS",
		head: "Idea → website.",
		detail: "Explore, prototype, build, ship.",
	},
	{ tag: "CONTACT", head: "Got an idea?", detail: "Say hi on LinkedIn." },
];
