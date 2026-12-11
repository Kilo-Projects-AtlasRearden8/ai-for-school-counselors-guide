# AI Manual for School Counselors

A free, printable beginner manual for school counselors who write college recommendation letters, student summary notes, event flyers, and parent emails with the help of free AI. Published by **Asdale Dynamics, LLC** and released under the MIT License.

## What this manual contains

- Writing college recommendation letters — step-by-step guide, copy-paste AI prompt, and fill-in letter template
- Student summary notes — one-page summaries teachers use when writing their own letters
- Event flyers — college night, financial aid night, and career fair flyers
- Parent emails — deadline reminders, invitations, and check-in emails for families
- Privacy and safety rules — never paste student names or grades into AI
- Free AI tools — no-cost browser tools you can use today

## Who this is for

High school counselors, college and career advisors, and registrar support staff. No technical experience is required — just a web browser.

## Usage

Read the guides in the `docs/` folder, or open the static HTML site in the `site/` folder.

### Option 1: Read the Markdown guides

Open any file in `docs/` with a text editor or Markdown viewer:

```
docs/01-recommendation-letters.md
docs/02-student-summary-notes.md
docs/03-event-flyers.md
docs/04-parent-emails.md
docs/05-privacy-and-safety.md
docs/06-free-ai-tools.md
```

Start with `docs/05-privacy-and-safety.md`: the privacy rule applies to every guide in this manual.

### Option 2: Browse the static HTML site

Open `site/index.html` in your web browser:

```
site/index.html
```

No build step or internet connection is needed after the files are on your computer. The pages link to each other and to the Markdown sources.

### Option 3: Serve the site locally (optional)

With Python 3:

```
python3 -m http.server 8000
```

Then open http://localhost:8000/site/index.html in your browser.

With Node.js:

```
npx http-server site -p 8000
```

Then open http://localhost:8000/index.html in your browser.

## How to use the AI prompts

1. Read `docs/05-privacy-and-safety.md` first: never paste student names, grades, ID numbers, or disciplinary information into a free AI tool.
2. Pick a free AI tool from `docs/06-free-ai-tools.md`.
3. Copy a prompt template from the guide you need (for example `docs/01-recommendation-letters.md`).
4. Replace only the bracketed placeholders with generic descriptions — no real names or grades.
5. Paste the AI output into a document, personalize it with real details you already know, then print or save it in your school's system.
6. Delete the AI chat when you are finished.

## Privacy rule (short version)

Never paste a real student name, grade, ID number, disciplinary record, or any personally identifying information into a free AI tool. Treat every AI conversation as public. See `docs/05-privacy-and-safety.md` for the full rules.

## Automated tests

This project includes a small offline test suite that checks the README, LICENSE, docs, HTML pages, local links, and word counts:

```
node --test tests/
```

Or with npm:

```
npm test
```

All tests must pass before publishing.

## About Asdale Dynamics, LLC

This manual is published by **Asdale Dynamics, LLC**, a beginner-friendly AI education company based in Indiana, formed in October 2026. It was created by Dylan Asdale, a registered nurse turned AI author and founder of Asdale Dynamics, LLC. Dylan's book *The Massive AI Manual* and hub site explain AI "like a friend would": plain English, step by step, never condescending.

The LLC focuses on beginner-friendly AI education, books and guides, and practical tools that the LLC can publish or sell.

This manual is education only. It is not medical or legal advice.

## License

MIT License. Copyright (c) 2026 Asdale Dynamics, LLC. See LICENSE for details.
