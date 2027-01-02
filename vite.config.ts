import react from "@vitejs/plugin-react";
import { resolve } from "node:path";
import { defineConfig } from "vite";

export default defineConfig({
	plugins: [react()],
	build: {
		rolldownOptions: {
			input: {
				main: resolve(import.meta.dirname, "index.html"),
				trace: resolve(
					import.meta.dirname,
					"projects/trace/index.html",
				),
				quotes: resolve(
					import.meta.dirname,
					"projects/3d-quotes/index.html",
				),
			},
		},
	},
});
