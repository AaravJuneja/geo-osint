import { bindings, defineConfig } from "cf/config";

export default defineConfig({
	worker: {
		name: "osint",
		workersDev: true,
		previewUrls: true,
		observability: { enabled: false },
		domains: ["osint.squeakyfiddlepro.me"],
		compatibilityDate: "2026-10-06",
		entrypoint: "src/worker.js",
		env: {
			ASSETS: bindings.assets(),
		},
	},
});
