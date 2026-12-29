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

// Same build as the small demo.
export default {
  ...base,
  input: "demo/workspace/index.html",
  output: { ...base.output, dir: "docs/workspace" },
  plugins: [css, ...base.plugins],
};
