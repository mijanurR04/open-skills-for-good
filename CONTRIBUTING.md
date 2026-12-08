# Contributing to open-skills-for-good

Thank you. This library grows when teachers, charity workers, small
business owners and creators share what actually worked for them.

## The quality bar

A skill merges only if it has all five files:

1. `SKILL.md` — frontmatter with name and description, when to use, inputs,
   steps, rules, output format.
2. `PROMPT.md` — a copy-paste prompt version for people without agents.
3. `EXAMPLES.md` — two worked examples, real input and real output.
4. `CHECKLIST.md` — at least five checkable quality items.
5. `test.json` — test cases the CI can verify.

And it must pass the honesty rules: no invented statistics, prices,
stories, certifications or religious references. Mark missing facts as
blanks to fill. A skill that has not been tested on a real task does not
merge, tell us in the pull request what real task you tested it on.

## Easiest first contributions

- Translate a skill's examples into your language.
- Add a worked example from your own classroom, charity or restaurant.
- Fix a prompt that gave you bad output, show the bad output in the issue.
- Request a skill your community needs.

## How to submit

1. Fork the repo, create a branch.
2. Add or edit files under `skills/<skill-name>/`.
3. Run `npm test` — structure tests must pass.
4. Open a pull request using the template. A human checks quality; CI
   checks structure.

## Conduct

Be kind. Many contributors are teachers and charity workers writing in a
second language. Credit every contributor in the skill they improve.
