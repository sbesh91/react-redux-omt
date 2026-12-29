import base from "./rollup.config.js";

// Each imported .css file becomes a style element, so the demo needs no extra dependency.
const css = {
  name: "css",
  transform(code, id) {
    if (!id.endsWith(".css")) return null;
    return {
      code: `const style = document.createElement("style");
style.textContent = ${JSON.stringify(code)};
document.head.append(style);`,
      map: { mappings: "" },
    };
  },
};

// The JSX debug info holds absolute paths, which must not be published.
const relativePaths = {
  name: "relative-paths",
  renderChunk: (code) => ({ code: code.replaceAll(`${process.cwd()}/`, ""), map: null }),
};

// Same build as the small demo.
export default {
  ...base,
  input: "demo/workspace/index.html",
  output: { ...base.output, dir: "docs/workspace" },
  plugins: [css, ...base.plugins, relativePaths],
};
