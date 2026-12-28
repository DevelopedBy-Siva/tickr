# Tickr

**Bring your CSV. Work through it.**

🔗 **[gettickr.vercel.app](https://gettickr.vercel.app)**

## Why this exists

I had a CSV I wanted to work through, and I didn't want to import it into a todo app or wrestle with checkboxes in a spreadsheet. So I built Tickr: open a CSV, check off or review rows, add notes as you go, and everything stays in your own file.

## How it works

1. Go to [gettickr.vercel.app](https://gettickr.vercel.app) in **Chrome** or **Edge**.
2. Click **Open CSV** (or drag a `.csv` file anywhere on the page) and allow write access. You can also try one of the built-in sample CSVs on the home page.
3. Customize your workspace (with a live preview of row 1):
   - **Main text**: the column used as the item title
   - **Clickable link** (optional): adds a link icon next to the title
   - **Row badge** (optional): shows one column as a pill on each row
   - **Detail fields**: columns shown in the side panel
   - **Tracking style**: **Checklist** (Done / To do), **Review** (Pass / Fail / Flag), or **Custom stages** (2–5 comma-separated labels, where the last stage counts as completed)
4. Work through your list. Every change is written back to the same file.
5. Click any row to open the side panel with its status controls, detail fields, and Markdown note.
6. Click **+ Add item** to add a new row. Only one field is required, and you choose which.
7. Use `⋮` on a row to **Edit** an item you added (**Delete** is inside the edit window) or **Hide** any item. Items that came from your file can't be edited or deleted. Hidden items stay in your file, don't count toward progress, and can be unhidden from the **Hidden** tab.

Progress is saved in your CSV inside `__tickr_completed__` and `__tickr_important__` columns (added if missing). Review verdicts and custom stages are stored in `__tickr_status__`, and notes, added items, and hidden items are tracked in `__tickr_note__`, `__tickr_added__`, and `__tickr_hidden__`, each created only when first needed. Your original columns are never modified.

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
- Built-in sample CSVs to try Tickr right away. GitHub Repo and Google Drive sync are planned next.

## Browser support

| Browser | Auto-save to file |
| --- | --- |
| Chrome, Edge, other Chromium | Yes |
| Firefox, Safari | No. Use **Download CSV** → **Full backup** after making changes |

Saving to a local file relies on the [File System Access API](https://developer.mozilla.org/docs/Web/API/File_System_API), which only Chromium browsers support.

## Privacy

No server, no tracking, no uploads. Your file is read and saved by your browser only. The only things stored locally in your browser are your theme, your workspace setup per file layout, your page size and required field choices, a backup copy of the last file (including its notes), and your recent files list (with file handles in Chromium browsers).

## Run it yourself

Tickr is a single static file, `index.html`. Open it directly in Chrome or Edge, or deploy it to any static host (Vercel, GitHub Pages, Netlify, Cloudflare Pages). There's no build step and nothing to install.