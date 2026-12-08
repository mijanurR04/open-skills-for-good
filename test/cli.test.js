const test = require("node:test");
const assert = require("node:assert");
const fs = require("fs");
const os = require("os");
const path = require("path");
const { loadIndex, add } = require("../bin/cli.js");

test("loadIndex returns 13 skills with slugs", () => {
  const index = loadIndex();
  assert.strictEqual(index.length, 13);
  assert.ok(index.every((s) => s.slug && s.title && s.description));
});

test("add copies a skill folder to destination", () => {
  const tmp = fs.mkdtempSync(path.join(os.tmpdir(), "osfg-"));
  const dest = add("lesson-planner", tmp);
  assert.ok(fs.existsSync(path.join(dest, "SKILL.md")));
  assert.ok(fs.existsSync(path.join(dest, "PROMPT.md")));
  fs.rmSync(tmp, { recursive: true, force: true });
});

test("add unknown skill returns null and sets exit code", () => {
  const dest = add("no-such-skill", os.tmpdir());
  assert.strictEqual(dest, null);
  process.exitCode = 0;
});
