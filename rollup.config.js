import commonjs from "@rollup/plugin-commonjs";
import nodeResolve from "@rollup/plugin-node-resolve";
import replace from "rollup-plugin-replace";
import OMT from "@surma/rollup-plugin-off-main-thread";
import babel from "@rollup/plugin-babel";
import html from "@open-wc/rollup-plugin-html";

const isProduction = process.env.NODE_ENV === "production";

const extensions = [".js", ".jsx", ".ts", ".tsx"];

// The JSX debug info holds absolute paths, which must not be published.
const relativePaths = {
  name: "relative-paths",
  renderChunk: (code) => ({ code: code.replaceAll(`${process.cwd()}/`, ""), map: null }),
};

export default {
  input: "demo/index.html",
  output: {
    dir: "docs/counter",
    format: "amd",
  },
  context: "globalThis",
  plugins: [
    nodeResolve({
      extensions,
      preferBuiltins: false,
      browser: true,
    }),
    commonjs(),
    babel({
      babelHelpers: "bundled",
      compact: isProduction,
      minified: isProduction,
      configFile: "./babel.config.json",
      extensions,
      include: ["./**/*"],
      exclude: "node_modules/**",
      sourceMaps: "both",
    }),
    replace({
      "process.env.NODE_ENV": JSON.stringify("production"),
    }),
    OMT(),
    html(),
    relativePaths,
  ],
};
