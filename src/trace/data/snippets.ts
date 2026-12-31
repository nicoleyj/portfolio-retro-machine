// The three code excerpts shown in the case study's "Under the hood" section.
// Copied from the TRACE frontend; the same code that is already public on the site.

export type TokenKind = "kw" | "fn" | "str" | "tag" | "com";

// A piece of a line: plain text, or [colour, text].
export type Token = string | [TokenKind, string];

export type CodeLine = {
	mark?: boolean; // highlight this line
	code: Token[];
};

export type Snippet = {
	dir: string[]; // folders shown in the editor bar
	file: string;
	fn?: string; // the function shown after the file name
	lines: CodeLine[];
};

export const SNIPPETS: Snippet[] = [
	{
		dir: ["components/", "transaction/"],
		file: "GuardrailCard.tsx",
		fn: "PaymentForm",
		lines: [
			{
				code: [
					["kw", "const"],
					" handleConfirm = ",
					["kw", "async"],
					" () => {",
				],
			},
			{
				code: [
					"  ",
					["kw", "if"],
					" (!stripe || !elements) ",
					["kw", "return"],
					";",
				],
			},
			{ code: ["  ", ["fn", "setLoading"], "(", ["kw", "true"], ");"] },
			{ code: ["  ", ["fn", "setError"], "(", ["kw", "null"], ");"] },
			{
				code: [
					"  ",
					["kw", "const"],
					" { paymentIntent, error } = ",
					["kw", "await"],
					" stripe.",
					["fn", "confirmPayment"],
					"({",
				],
			},
			{ code: ["    elements,"] },
			{ code: ["    confirmParams: {"] },
			{
				code: [
					"      return_url: ",
					[
						"str",
						"`${window.location.origin}/payment-return?session_id=${sessionId}`",
					],
					",",
				],
			},
			{ code: ["    },"] },
			{
				mark: true,
				code: ["    redirect: ", ["str", '"if_required"'], ","],
			},
			{ code: ["  });"] },
			{ code: ["  ", ["kw", "if"], " (error) {"] },
			{
				code: [
					"    ",
					["fn", "setError"],
					"(error.message ?? ",
					["str", '"Payment failed"'],
					");",
				],
			},
			{
				code: [
					"    ",
					["fn", "setLoading"],
					"(",
					["kw", "false"],
					");",
				],
			},
			{ code: ["    ", ["kw", "return"], ";"] },
			{ code: ["  }"] },
			{
				mark: true,
				code: [
					"  ",
					["kw", "if"],
					" (paymentIntent?.status === ",
					["str", '"succeeded"'],
					") ",
					["fn", "onConfirm"],
					"();",
				],
			},
			{ code: ["  ", ["fn", "setLoading"], "(", ["kw", "false"], ");"] },
			{ code: ["};"] },
		],
	},
	{
		dir: ["components/", "transaction/"],
		file: "GuardrailCard.tsx",
		lines: [
			{
				mark: true,
				code: [
					["kw", "const"],
					" isConfirmed = order.status === ",
					["str", '"confirmed"'],
					";",
				],
			},
			{
				mark: true,
				code: [
					["kw", "const"],
					" isCancelled = order.status === ",
					["str", '"cancelled"'],
					";",
				],
			},
			{ code: [" "] },
			{
				code: [
					["kw", "const"],
					" labelText = isConfirmed ? ",
					["str", '"Order authorized"'],
				],
			},
			{ code: ["  : isCancelled ? ", ["str", '"Order cancelled"']] },
			{ code: ["  : ", ["str", '"Authorization Required"'], ";"] },
			{ code: [" "] },
			{
				code: [
					[
						"com",
						"// …colours, shimmer and banner styles follow the same pattern",
					],
				],
			},
			{ code: [" "] },
			{ code: ["{isConfirmed || isCancelled ? ("] },
			{
				code: [
					"  <div className={",
					["str", "`… ${bannerStyle}`"],
					"}>",
					["com", "…"],
					"</div>",
				],
			},
			{ code: [") : order.clientSecret ? ("] },
			{
				code: [
					"  ",
					["tag", "<Elements"],
					" stripe={stripePromise} options={{ clientSecret: order.clientSecret, ",
					["com", "…"],
					" }}>",
				],
			},
			{
				code: [
					"    ",
					["tag", "<PaymentForm"],
					" onConfirm={onConfirm} onCancel={onCancel} sessionId={order.id} ",
					["tag", "/>"],
				],
			},
			{ code: ["  ", ["tag", "</Elements"], ">"] },
			{ code: [") : ("] },
			{ code: ["  <button disabled>Loading...</button>"] },
			{ code: [")}"] },
		],
	},
	{
		dir: ["hooks/"],
		file: "useChat.ts",
		lines: [
			{ code: [["kw", "const"], " tryNewChat = () => {"] },
			{
				mark: true,
				code: ["  ", ["kw", "if"], " (pendingCheckoutId) {"],
			},
			{
				code: [
					"    ",
					["fn", "setShowAbandonDialog"],
					"(",
					["kw", "true"],
					");",
				],
			},
			{ code: ["  } ", ["kw", "else"], " {"] },
			{
				code: [
					"    sessionStorage.",
					["fn", "removeItem"],
					"(",
					["str", '"trace_messages"'],
					");",
				],
			},
			{ code: ["    ", ["fn", "setMessages"], "([]);"] },
			{ code: ["  }"] },
			{ code: ["};"] },
			{ code: [" "] },
			{
				code: [
					["kw", "const"],
					" confirmAbandon = ",
					["kw", "async"],
					" () => {",
				],
			},
			{
				mark: true,
				code: [
					"  ",
					["kw", "if"],
					" (pendingCheckoutId) ",
					["kw", "await"],
					" api.",
					["fn", "cancelCheckout"],
					"(pendingCheckoutId);",
				],
			},
			{
				code: [
					"  sessionStorage.",
					["fn", "removeItem"],
					"(",
					["str", '"trace_messages"'],
					");",
				],
			},
			{ code: ["  ", ["fn", "setMessages"], "([]);"] },
			{
				code: [
					"  ",
					["fn", "setPendingCheckoutId"],
					"(",
					["kw", "null"],
					");",
				],
			},
			{
				code: [
					"  ",
					["fn", "setShowAbandonDialog"],
					"(",
					["kw", "false"],
					");",
				],
			},
			{ code: ["};"] },
		],
	},
];
