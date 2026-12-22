# Tickr

**Your CSV, as a checklist.**

🔗 **[gettickr.vercel.app](https://gettickr.vercel.app)**

## Why this exists

I had a CSV I wanted to work through, and I didn't want to import it into a todo app or wrestle with checkboxes in a spreadsheet. So I built Tickr: open a CSV, check items off, and your progress saves straight back to the file. Small tool, one job.

## How it works

1. Go to [gettickr.vercel.app](https://gettickr.vercel.app) in **Chrome** or **Edge**.
2. Click **Open a CSV file** (or drag a file onto the page) and allow write access.
3. Choose what to show:
   - **Main text**: the column used as the todo title
   - **Link** (optional): makes the title a clickable link
   - **Extra columns**: shown as small chips next to each item
4. Tick items off. Each tick is written back to the same file.
5. Click the paper icon on any item to add a note.
6. Click **Add item** to add a new row. Only one field is required, and you choose which.

Star an item to mark it important, or tick it when it's completed. Both are saved in your CSV, in `__tickr_important__` and `__tickr_completed__` columns (added if missing).

## Notes

Each item can have its own note, written in Markdown. Switch between **Edit** and **Preview**, then click **Save note** (or press Ctrl/Cmd+Enter). A blue icon marks items that have a note.

Headings, bold, italic, strikethrough, lists, task lists, links, quotes, code and tables are supported. Raw HTML is shown as plain text.

Notes are saved in your CSV, in a column named `__tickr_note__`, which is added when you save your first note. It never appears in column setup, chips, search, filter or sort.

## Features

- Works with any CSV (comma, tab or semicolon separated). No fixed column names.
- Add new items from a dialog, with just one required field.
- Markdown notes on any item, stored in the CSV itself.
- Search, filter by a column's value, and sort by any column (numbers sort numerically).
- All / To do / Done / Important views and a progress bar.
- Choose what is on screen with **View options**: any column except the main text, plus the star, note and tick buttons. Search, filter and sort are not affected.
- Light and dark theme, with your choice remembered.
- Remembers your column choices per file layout, and **Resume last file** reopens the previous file in one click.

## Browser support

| Browser | Auto-save to file |
| --- | --- |
| Chrome, Edge, other Chromium | Yes |
| Firefox, Safari | No. Use **Download CSV** after making changes |

Saving to a local file relies on the [File System Access API](https://developer.mozilla.org/docs/Web/API/File_System_API), which only Chromium browsers support.

## Privacy

No server, no tracking, no uploads. Your file is read and saved by your browser only. The only things stored in your browser are your theme, your column choices, your **What to show** settings, your required field choice, a backup copy of the last file (including its notes), and a handle to the last opened file (used by **Resume last file**).

## Run it yourself

Tickr is a single static file, `index.html`. Open it directly in Chrome or Edge, or deploy it to any static host (Vercel, GitHub Pages, Netlify, Cloudflare Pages). There's no build step and nothing to install.
