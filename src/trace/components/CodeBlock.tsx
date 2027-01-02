import type { Snippet, Token } from "../data/snippets";

type CodeBlockProps = { snippet: Snippet };

// A piece of a line: plain text stays plain, [kind, text] gets a colour class.
function renderToken(token: Token, i: number) {
	if (typeof token === "string") return token;
	const [kind, text] = token;
	return (
		<span key={i} className={`t-${kind}`}>
			{text}
		</span>
	);
}

export default function CodeBlock({ snippet }: CodeBlockProps) {
	const { dir, file, fn, lines } = snippet;

	return (
		<figure className="cs-editor">
			<figcaption className="cs-editor__bar">
				<span className="cs-editor__dots" aria-hidden="true"></span>
				<span className="cs-editor__path">
					{dir.map((d) => (
						<span key={d} className="cs-editor__dir">
							{d}
						</span>
					))}
					<b>{file}</b>
					{fn && (
						<>
							<span className="cs-editor__sep" aria-hidden="true">
								›
							</span>
							<span className="cs-editor__fn">{fn}</span>
						</>
					)}
				</span>
			</figcaption>
			<pre className="cs-code cs-code--hl">
				<code>
					{lines.map((line, i) => (
						<span
							key={i}
							className={line.mark ? "ln is-mark" : "ln"}
						>
							{line.code.map(renderToken)}
						</span>
					))}
				</code>
			</pre>
		</figure>
	);
}
