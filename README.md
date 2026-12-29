# Code de la route in English

A free study app for the French driving theory test (permis B), taught in English with exam-style questions in French.

**Open the app: https://priscillelehe.github.io/code-de-la-route/**

- **Learn:** illustrated lessons in English for the 10 exam themes, with the French words you need
- **Cards:** road signs, vocabulary and key numbers, with spaced repetition
- **Questions:** quizzes by theme and timed 40-question mock exams (35 to pass)
- **Progress:** strong and weak themes, exam history and an expected score

Progress is saved in your browser. The Progress page gives you a code to move it to another device.

## Good to know

The questions are practice questions written for this app with the help of AI. They are not official exam questions, and there may be mistakes. For the rules themselves, use [service-public.gouv.fr](https://www.service-public.gouv.fr) and [securite-routiere.gouv.fr](https://www.securite-routiere.gouv.fr).

## Changing the app

Plain HTML, CSS and JavaScript, with no build step. Every push to `main` updates the site.

| File | What it holds |
| --- | --- |
| `js/lessons.js` | Themes and lessons |
| `js/questions.js` | Questions (format explained at the top) |
| `js/words.js` | Vocabulary and key numbers |
| `js/signs-data.js`, `js/signs-art.js` | Road sign names and artwork |
| `js/scenes.js` | Draws the road pictures |
| `js/app.js` | Screens, scoring and saved progress |

Sign artwork: Wikimedia Commons, through [@road-signs/fr](https://github.com/karlnorling/road-signs) (MIT).
