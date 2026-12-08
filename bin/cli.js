#!/usr/bin/env node
// open-skills-for-good CLI: list skills, or copy one into a skills folder.
const fs = require("fs");
const path = require("path");

const SKILLS_DIR = path.join(__dirname, "..", "skills");

function loadIndex() {
  return JSON.parse(fs.readFileSync(path.join(SKILLS_DIR, "index.json"), "utf8"));
}

function list() {
  for (const s of loadIndex()) {
    console.log(`${s.slug.padEnd(26)} ${s.audience} — ${s.description}`);
  }
}

function add(slug, destRoot) {
  const index = loadIndex();
  const skill = index.find((s) => s.slug === slug);
  if (!skill) {
    console.error(`Unknown skill: ${slug}. Run "open-skills-for-good list".`);
    process.exitCode = 1;
    return null;
  }
  const src = path.join(SKILLS_DIR, slug);
  const dest = path.join(destRoot || process.cwd(), slug);
  fs.cpSync(src, dest, { recursive: true });
  console.log(`Added ${slug} to ${dest}`);
  return dest;
}

if (require.main === module) {
  const [cmd, arg, dest] = process.argv.slice(2);
  if (cmd === "list") list();
  else if (cmd === "add" && arg) add(arg, dest);
  else {
    console.log("Usage: open-skills-for-good list | add <skill> [dest-folder]");
    if (cmd) process.exitCode = 1;
  }
}

module.exports = { loadIndex, list, add, SKILLS_DIR };
