# Bible or Tradition?

A Christmas game for a group and a projector. Discuss each statement, then reveal the answer and Bible reference. Each game picks 20 shuffled questions; no accounts, phones, or internet connection are needed while playing.

**Bible** means the statement is explicitly in the text. **Tradition** means the cited accounts do not state it; it does not necessarily mean the statement is false.

## Run locally

Serve this folder with any static web server, for example:

```sh
python3 -m http.server 8000
```

Open `http://localhost:8000/`. JavaScript modules may not load when opening the HTML file directly.

## Update the questions

Edit [`questions.js`](./questions.js). Each entry has a `statement`, an `answer` (`"bible"` or `"tradition"`), a short `explanation`, and a `reference`. Keep the statements precise and the references easy to check. A tradition answer means the specific claim is not stated, not that Scripture disproves it. Keep at least 20 questions for a full round.

Run `npm test` to check the question data and round selection. The site has no dependencies or build step.

## Publish on GitHub Pages

Push this repository to GitHub. Under **Settings → Pages**, choose **Deploy from a branch**, select the branch containing these files and the **/ (root)** folder, and save. The site works at both a domain root and a repository subpath. No build or Actions workflow is required.
