import base from "./rollup.config.js";

// Same build as the demo. bench/run.mjs serves its own HTML, so the HTML plugin is dropped.
export default {
  ...base,
  input: ["bench/main.tsx", "bench/worker.tsx"],
  output: { dir: "node_modules/.cache/omt-bench", format: "amd" },
  plugins: base.plugins.filter((p) => p.name !== "@open-wc/rollup-plugin-html"),
};
