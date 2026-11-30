import { describe, it } from "node:test";
import assert from "node:assert/strict";
import { normalizeUsername } from "./github.js";

describe("normalizeUsername", () => {
  it("keeps a plain username", () => {
    assert.equal(normalizeUsername("octocat"), "octocat");
    assert.equal(normalizeUsername("  octocat "), "octocat");
  });

  it("strips a leading @", () => {
    assert.equal(normalizeUsername("@octocat"), "octocat");
  });

  it("strips a profile URL prefix and trailing slash", () => {
    assert.equal(normalizeUsername("https://github.com/octocat"), "octocat");
    assert.equal(normalizeUsername("http://www.github.com/octocat/"), "octocat");
  });

  it("strips a trailing .svg", () => {
    assert.equal(normalizeUsername("octocat.svg"), "octocat");
  });

  it("handles missing input", () => {
    assert.equal(normalizeUsername(null), "");
    assert.equal(normalizeUsername(undefined), "");
  });
});
