const test = require("node:test");
const assert = require("node:assert");
const fs = require("fs");
const path = require("path");

const ROOT = path.join(__dirname, "..");
const index = JSON.parse(fs.readFileSync(path.join(ROOT, "skills/index.json"), "utf8"));

test("index lists 12 skills", () => {
  assert.strictEqual(index.length, 12);
});

for (const skill of index) {
  test(`${skill.slug} has all five files and valid structure`, () => {
    const dir = path.join(ROOT, "skills", skill.slug);
    for (const f of ["SKILL.md", "PROMPT.md", "EXAMPLES.md", "CHECKLIST.md", "test.json"]) {
      assert.ok(fs.existsSync(path.join(dir, f)), `${skill.slug} missing ${f}`);
    }
    const skillMd = fs.readFileSync(path.join(dir, "SKILL.md"), "utf8");
    assert.match(skillMd, new RegExp(`^---\\nname: ${skill.slug}`));
    assert.match(skillMd, /description:/);
    const examples = fs.readFileSync(path.join(dir, "EXAMPLES.md"), "utf8");
    assert.ok((examples.match(/## Example/g) || []).length >= 2, "needs 2 examples");
    const checklist = fs.readFileSync(path.join(dir, "CHECKLIST.md"), "utf8");
    assert.ok((checklist.match(/- \[ \]/g) || []).length >= 5, "needs 5 checklist items");
    const cases = JSON.parse(fs.readFileSync(path.join(dir, "test.json"), "utf8"));
    assert.ok(cases.cases.length >= 2, "needs 2 test cases");
    for (const c of cases.cases) {
      assert.ok(c.input && c.must.length >= 1, "test case shape");
    }
  });
}

test("root files exist", () => {
  for (const f of ["README.md", "LICENSE", "CONTRIBUTING.md", "PROFILE-README.md", "package.json"]) {
    assert.ok(fs.existsSync(path.join(ROOT, f)), `missing ${f}`);
  }
});
