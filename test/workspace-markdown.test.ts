import assert from "assert";
import React from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { Markdown } from "../demo/workspace/issue/markdown";

const html = (text: string) =>
  renderToStaticMarkup(React.createElement(Markdown, { text }))
    .replace(/^<div class="issue-markdown">|<\/div>$/g, "")
    .replace(/ target="_blank" rel="noreferrer"/g, "");

describe("Markdown", () => {
  it("renders paragraphs, lists, and inline marks", () => {
    assert.equal(
      html("One **two `x`**\nthree\n\n- a\n- b\n1. c"),
      "<p>One <strong>two <code>x</code></strong>\nthree</p><ul><li>a</li><li>b</li></ul><ol><li>c</li></ol>"
    );
  });
  it("links only http and https, and escapes the rest", () => {
    assert.equal(
      html("[a](https://x.dev/a) https://y.dev/b."),
      '<p><a href="https://x.dev/a">a</a> <a href="https://y.dev/b">https://y.dev/b</a>.</p>'
    );
    assert.equal(html("[a](javascript:alert)"), "<p>[a](javascript:alert)</p>");
    assert.equal(html("<img src=x>"), "<p>&lt;img src=x&gt;</p>");
  });
});
