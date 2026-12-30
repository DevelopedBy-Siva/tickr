# Tickr

**Bring your CSV. Work through it.**

🔗 **[gettickr.vercel.app](https://gettickr.vercel.app)**

## Why this exists

I had a CSV I wanted to work through, and I didn't want to import it into a todo app or wrestle with checkboxes in a spreadsheet. So I built Tickr: open a CSV, check off or review rows, add notes as you go, and everything stays in your own file, whether it lives on your computer, in a GitHub repository, or in Google Drive.

## How it works

1. Go to [gettickr.vercel.app](https://gettickr.vercel.app) in **Chrome** or **Edge** (needed only for saving to local files).
2. Click **Open CSV** (or drag a `.csv` file anywhere on the page) and allow write access. You can also open a file with **GitHub Repo** or **Google Drive** (see [Cloud sync](#cloud-sync)). You can also try one of the built-in sample CSVs on the home page.
3. Customize your workspace (with a live preview of row 1):
   - **Main text**: the column used as the item title
   - **Clickable link** (optional): adds a link icon next to the title
   - **Row badge** (optional): shows one column as a pill on each row
   - **Detail fields**: columns shown in the side panel
   - **Tracking style**: **Checklist** (Done / To do), **Review** (Pass / Fail / Flag), or **Custom stages** (2–5 comma-separated labels, where the last stage counts as completed)
4. Work through your list. Changes to local and Drive files are saved back to the same file; GitHub changes are saved when you commit them.
5. Click any row to open the side panel with its status controls, detail fields, and Markdown note.
6. Click **+ Add item** to add a new row. Only one field is required, and you choose which.
7. Use `⋮` on a row to **Edit** an item you added (**Delete** is inside the edit window) or **Hide** any item. Items that came from your file can't be edited or deleted. Hidden items stay in your file, don't count toward progress, and can be unhidden from the **Hidden** tab.

Progress is saved in your CSV inside `__tickr_completed__` and `__tickr_important__` columns (added if missing). Review verdicts and custom stages are stored in `__tickr_status__`, and notes, added items, and hidden items are tracked in `__tickr_note__`, `__tickr_added__`, and `__tickr_hidden__`, each created only when first needed. Your original columns are never modified.

## Cloud sync

### GitHub

Click **GitHub Repo**, then sign in with **Continue with GitHub** or paste a fine-grained personal access token with **Contents: Read and write** on the repository you want to use. Choose a `.csv` file and work through it.

Edits are not committed automatically. Click the sync badge to review the diff, write a commit message and commit to the branch. You can also pull the latest version there. If the file changed on GitHub since you opened it, Tickr flags a conflict instead of overwriting it.

### Google Drive

Click **Google Drive**, sign in and pick a `.csv` file. Changes save automatically after a short pause. Tickr uses the `drive.file` scope, so it only sees the files you pick. If the file changed elsewhere, Tickr flags a conflict before saving.

## Download CSV

| Option | Added items | Tickr columns |
| --- | --- | --- |
| **Original** | No | No |
| **With added items** | Yes | No |
| **Full backup** | Yes | Yes |

All three include hidden items. Choose **Full backup** if you want to reopen the file in Tickr with your progress, notes, and added and hidden items. You can also use **Inspect CSV & columns** in the `⋮` menu to preview the raw output before downloading.

## Notes

Each item can have its own note, written in Markdown inside the side panel. Switch between **Edit** and **Preview**, then click **Save note** (or press Ctrl/Cmd+Enter). Notes also save automatically when you switch items or close the panel. A highlighted paper icon marks items that have a note.

Headings, bold, italic, strikethrough, lists, task lists, links, quotes, code and tables are supported. Raw HTML is shown as plain text.

Notes are saved in your CSV in `__tickr_note__`, which is added when you save your first note. It never appears in setup, item details, search, filter or sort.

## Features

- Open a single `.csv` file or an entire folder (recursively), see each CSV's live status and progress bar, filter/sort files, and switch between them.
- Works with any CSV (comma, tab or semicolon separated). No fixed column names.
- Three tracking styles: **Checklist**, **Review** (Pass / Fail / Flag), and **Custom stages**.
- Slide-over side panel combining row details, status controls, and Markdown notes.
- Keyboard navigation (`j`/`k` to move, `Enter` to open the side panel, `x` to toggle or cycle status, `s` to star, `n` for notes, `/` to search, `?` for shortcuts).
- Add new items from a dialog with one required field, then edit or delete them.
- Hide items you don't need without removing them from the file.
- Search, filter by a column's value, sort by any column (numbers sort numerically), and paginate.
- Status tabs, **Starred**, and **Hidden** views with live counts and a progress bar.
- Choose which detail columns appear in the side panel without affecting search, filter, or sort.
- Light and dark theme, remembered automatically.
- Remembers your setup per file layout and keeps a **Recent** list of your last 5 files.
- Built-in sample CSVs to try Tickr right away.
- Open and save CSVs in GitHub repositories and Google Drive.

## Browser support

| Browser | Saving to a local file |
| --- | --- |
| Chrome, Edge, other Chromium | Automatic |
| Firefox, Safari | Use **Download CSV** → **Full backup** after making changes |

Automatic local saving relies on the [File System Access API](https://developer.mozilla.org/docs/Web/API/File_System_API), which only Chromium browsers support. GitHub and Google Drive saving don't depend on it.

## Privacy

No tracking. Local files are read and saved by your browser only. GitHub and Drive files travel directly between your browser and GitHub or Google. The one server-side piece is `api/github-token.js`, which provides the public sign-in configuration and completes GitHub sign-in; your CSV is not sent to it.

Your browser stores your theme, workspace setup per file layout, page size and required field choices, a backup copy of the last file (including its notes), and your recent files list. A GitHub token is kept in `sessionStorage` for the current tab only.

## Run it yourself

The app is a single static file, `index.html`, with no build step. Open it directly in Chrome or Edge for local files, or deploy it to a static host.

For cloud sync, deploy to a host such as Vercel:

- **GitHub:** a fine-grained token works without a server. For one-click sign-in, deploy `api/github-token.js`, set `GITHUB_CLIENT_ID` and `GITHUB_CLIENT_SECRET`, and set `githubAppSlug` in `CLOUD_CONFIG` to your own GitHub App.
- **Google Drive:** enable the Google Drive API and Google Picker API, create an OAuth web client ID (with your site as an authorized JavaScript origin) and a browser-restricted API key, then set `GOOGLE_CLIENT_ID`, `GOOGLE_API_KEY` and `GOOGLE_APP_ID`, or paste them into `CLOUD_CONFIG`.
