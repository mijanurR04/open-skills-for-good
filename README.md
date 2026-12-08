# open-skills-for-good

Free, tested AI prompts and agent skills for the people who do good work
with small budgets: **teachers, nonprofit and charity workers, small halal
businesses, and short-form creators**, worldwide.

No account. No paywall. Plain English. Small text files that work on low
bandwidth and offline after download. MIT licensed, use them anywhere.

## Who it is for

- A trainee teacher in Sylhet preparing tomorrow's lesson plan
- A charity worker writing a grant or a Ramadan appeal with no copywriter
- A halal restaurant owner scripting a Reel from phone clips
- A creator captioning videos in English, Bengali or Banglish

## Install

With the CLI (copies a skill into your agent skills folder):

```bash
npx open-skills-for-good list
npx open-skills-for-good add lesson-planner
```

Or by hand: copy any folder from `skills/` into your agent's skills
directory, or open its `PROMPT.md` and paste the prompt into Claude or any
AI assistant. Every skill works both ways.

## Try it in 2 minutes

No install needed. Open [Lesson Planner PROMPT.md](skills/lesson-planner/PROMPT.md),
paste it into Claude or any AI assistant, and give it your topic, class level
and available time. Example input:

> Topic: Fractions, half and quarter. Maths, Class 4, age 9 to 10. 40 minutes.
> Students can count and share equally. Materials: blackboard, paper circles.

You get back objectives, timed activities (hook, teach, pairs, independent
work) and an exit check with answers, ready to adapt for your class. Every
skill works the same way, and every skill ships with two worked examples like
this one so you can judge the output before you trust it.

## Skills (13)

| Skill | For | What it does |
| --- | --- | --- |
| [Lesson Planner](skills/lesson-planner/SKILL.md) | Teachers | Turn a topic, class level and available time into a complete, teachable lesson plan with objectives, timed activities and a quick assessment. |
| [Exam Question Writer](skills/exam-question-writer/SKILL.md) | Teachers | Write fair exam questions from a chapter or topic, with a difficulty mix, marks allocation and a complete answer key. |
| [Classroom Explainer](skills/classroom-explainer/SKILL.md) | Teachers | Explain a hard topic three ways, simple words, a story, and a real-life example, so every student in the class can follow. |
| [Grant Writer](skills/grant-writer/SKILL.md) | Nonprofit and charity workers | Build an honest grant proposal structure from a project description, with clear need, activities, outcomes and a budget table with no invented numbers. |
| [Charity Appeal](skills/charity-appeal/SKILL.md) | Nonprofit and charity workers | Write a dignified charity appeal with a clear need, honest numbers and one clear call to action, without exaggeration or guilt pressure. |
| [Volunteer Coordinator](skills/volunteer-coordinator/SKILL.md) | Nonprofit and charity workers | Write volunteer recruitment messages, a fair rota, reminder messages and thank-you notes that keep volunteers coming back. |
| [Restaurant Reel Script](skills/restaurant-reel-script/SKILL.md) | Small halal businesses | Turn a menu item or photo description into a short Reel script with hook, shot list, on-screen text, voiceover lines and caption. No music assumptions. |
| [Menu Describer](skills/menu-describer/SKILL.md) | Small halal businesses | Write appetising, honest menu descriptions from ingredients and cooking method, in the owner's voice, without false claims. |
| [Customer Reply](skills/customer-reply/SKILL.md) | Small halal businesses | Write warm WhatsApp, review and complaint replies in the owner's voice that keep customers and solve problems without over-promising. |
| [Caption Workflow](skills/caption-workflow/SKILL.md) | Creators | Segment captions for Reels, Shorts and TikTok with safe-zone rules and Bengali, Banglish and English guidance, so text is readable and never hidden by buttons. |
| [Umrah Journey Content](skills/umrah-journey-content/SKILL.md) | Creators and travel agencies | Write respectful Umrah and Hajj journey Reel and post scripts for travel agencies: the journey, the guidance, the feeling, without exaggeration or false promises. |
| [Hook Writer](skills/hook-writer/SKILL.md) | Creators | Write honest first-2-second hooks for educational and food videos that earn attention without clickbait lies. |
| [Parent-Teacher Message](skills/parent-teacher-message/SKILL.md) | Teachers | Write warm, clear parent-teacher messages for progress, absence, meetings and gentle concerns, in English, Bengali or Banglish, without blame or invented facts. |

## Quality bar

Every skill ships with instructions an agent can follow (`SKILL.md`), a
copy-paste prompt (`PROMPT.md`), two worked examples (`EXAMPLES.md`), a
quality checklist (`CHECKLIST.md`) and tests (`test.json`). A skill that
has not been tested on a real task does not merge. Honesty rules are built
in: no invented statistics, prices, stories or religious references.

## Contributing

See [CONTRIBUTING.md](CONTRIBUTING.md). Easiest first contributions:
translate a skill's examples, add a worked example from your own classroom,
charity or restaurant, or report a prompt that gave bad output.

## Author

Mijanur Rahman Jisan, teacher trainee at Government Teachers' Training
College, Sylhet, Bangladesh, and video editor for halal small businesses.
Built because the people around him, trainee teachers, charity workers and
small restaurant owners, had no AI tooling made for them.

## License

MIT. See [LICENSE](LICENSE).
