import { useState } from "react";
import { useReveal } from "./hooks/useReveal";
import Nav from "./components/Nav";
import Hero from "./components/Hero";
import Featured from "./components/Featured";
import BeforeTrace from "./components/BeforeTrace";
import Dialog from "./components/Dialog";
import type { DialogId } from "./data/dialogs";

export default function App() {
	const [dialog, setDialog] = useState<DialogId | null>(null);
	useReveal();

	return (
		<>
			<Nav onOpen={setDialog} />
			<main id="top">
				<Hero dialogOpen={dialog !== null} onOpen={setDialog} />
				<Featured />
				<BeforeTrace />
			</main>
			<Dialog open={dialog} onClose={() => setDialog(null)} />
		</>
	);
}
