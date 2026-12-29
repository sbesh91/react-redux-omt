import assert from "assert";
import { best, matches, split, wordsOf } from "../demo/workspace/ui/match";

describe("Command palette matching", () => {
  it("needs every word, in any order and case", () => {
    assert.equal(matches("Set status to Done", wordsOf(" done  SET ")), true);
    assert.equal(matches("Set status to Done", wordsOf("done todo")), false);
  });
  it("puts names that start with the query first, and keeps the limit", () => {
    const people = ["Joanna", "Bo", "Anna", "Hanna"].map((name) => ({ name }));
    const found = best(people, "anna", ({ name }) => `Assign to ${name}`, 2);
    assert.deepEqual(found.map(({ name }) => name), ["Anna", "Joanna"]);
  });
  it("splits matches out, whatever characters they have", () => {
    assert.deepEqual(split("Fix login (beta)", wordsOf("LOGIN (")), ["Fix ", "login", " ", "(", "beta)"]);
    assert.deepEqual(split("checkout", wordsOf("ch check")), ["", "check", "out"]);
    assert.deepEqual(split("checkout", []), ["checkout"]);
  });
});
