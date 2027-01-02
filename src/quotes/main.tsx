import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import QuotesPage from "./QuotesPage";
import "./quotes.css";

createRoot(document.getElementById("root")!).render(
	<StrictMode>
		<QuotesPage />
	</StrictMode>,
);
