# Quiz App

A browser-based TypeScript quiz with five general-knowledge questions and four choices per question. The questions are stored in `script.ts`.

## Setup

You need Node.js, npm, and a browser. Open a terminal in the project folder and run:

```sh
npm ci
npx tsc script.ts --strict --target ES2020
```

The second command compiles `script.ts` to `script.js`. Open `index.html` in your browser to start the quiz. Re-run the compile command and refresh the page after editing `script.ts`.

## How to use

1. Select one answer from the four options.
2. Use **Next** or **Prev** to move between questions. The app saves your selection as you navigate and restores it when you return.
3. Use **Check** for immediate feedback on the current answer.
4. On the fifth question, select an answer and click **Submit** to see your score out of five.
5. Refresh the page to start a new attempt.

## Project files

| File | Purpose |
| --- | --- |
| `index.html` | Quiz controls and page structure |
| `style.css` | Layout and feedback styling |
| `script.ts` | Questions, answer selection, navigation, and scoring |
| `script.js` | Compiled JavaScript loaded by the browser |

The current quiz displays the total score. Separate correct and incorrect totals, a post-submission review, and an in-app restart button are pending.
