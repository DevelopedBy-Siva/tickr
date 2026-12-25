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
   - **Extra columns**: shown under each item when you expand it, labeled by column name
4. Tick items off. Each tick is written back to the same file.
5. Click a row, or the arrow at its right end, to show or hide its details.
6. Click the paper icon on any item to add a note.
7. Click **Add item** to add a new row. Only one field is required, and you choose which.
8. Edit an item you added with the pencil icon. **Delete** is inside the edit window. Items that came from your file can't be edited or deleted.
9. Hide any item with the crossed-eye icon. Hidden items stay in your file, don't count toward progress, and can be unhidden from the hidden view.

Star an item to mark it important, or tick it when it's completed. Both are saved in your CSV, in `__tickr_important__` and `__tickr_completed__` columns (added if missing). Added and hidden items are tracked in `__tickr_added__` and `__tickr_hidden__`, created when first needed.

## Download CSV

| Option | Added items | Tickr columns |
| --- | --- | --- |
| **Original** | No | No |
| **With added items** | Yes | No |
| **Full backup** | Yes | Yes |

All three include hidden items. Choose **Full backup** if you want to reopen the file in Tickr with your progress, notes, and added and hidden items.

## Notes

Each item can have its own note, written in Markdown. Switch between **Edit** and **Preview**, then click **Save note** (or press Ctrl/Cmd+Enter). A blue icon marks items that have a note.

Headings, bold, italic, strikethrough, lists, task lists, links, quotes, code and tables are supported. Raw HTML is shown as plain text.

Notes are saved in your CSV, in a column named `__tickr_note__`, which is added when you save your first note. It never appears in column setup, item details, search, filter or sort.

## Features

- Works with any CSV (comma, tab or semicolon separated). No fixed column names.
- Add new items from a dialog, with just one required field, then edit or delete them.
- Hide items you don't need, without removing them from the file.
- Markdown notes on any item, stored in the CSV itself.
- Search, filter by a column's value, and sort by any column (numbers sort numerically).
- All / To do / Done / Important (star) / Hidden (crossed eye) views and a progress bar.
- Choose what is on screen with **View options**: any column except the main text, plus the star, note, tick, edit and hide buttons. Search, filter and sort are not affected.
- Light and dark theme, with your choice remembered.
- Remembers your column choices per file layout, and **Resume last file** reopens the previous file in one click.

## Browser support

| Browser | Auto-save to file |
| --- | --- |
| Chrome, Edge, other Chromium | Yes |
| Firefox, Safari | No. Use **Download CSV** → **Full backup** after making changes |

Saving to a local file relies on the [File System Access API](https://developer.mozilla.org/docs/Web/API/File_System_API), which only Chromium browsers support.

## Privacy

No server, no tracking, no uploads. Your file is read and saved by your browser only. The only things stored in your browser are your theme, your column choices, your **What to show** settings, your required field choice, a backup copy of the last file (including its notes), and a handle to the last opened file (used by **Resume last file**).

## Run it yourself

Tickr is a single static file, `index.html`. Open it directly in Chrome or Edge, or deploy it to any static host (Vercel, GitHub Pages, Netlify, Cloudflare Pages). There's no build step and nothing to install.
