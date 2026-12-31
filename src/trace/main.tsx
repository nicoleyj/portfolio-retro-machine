import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import CaseStudy from "./CaseStudy";
import "./trace.css";

createRoot(document.getElementById("root")!).render(
	<StrictMode>
		<CaseStudy />
	</StrictMode>,
);
