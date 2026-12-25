# NEXUS

A personal bookmark dashboard that keeps your saved links in one place.

**Live:** https://nexus.anshu.eu.org

![NEXUS dashboard](screenshot.png)

## Features

- Bookmarks organized by categories and folders
- Search across all bookmarks
- Keyboard shortcuts: `/` to search, `↑`/`↓` to move, `Enter` to open, `Esc` to clear
- Frequent section for the links you pin
- Comfortable and compact layout
- Import bookmarks from a browser HTML export (merge or replace)
- Edit bookmark names
- Changes saved in your browser, with a reset option

## Import bookmarks

1. Export your bookmarks as an HTML file from your browser.
   - **Firefox:** Bookmarks Manager (`Ctrl+Shift+O`) → **Import and Backup** → **Export Bookmarks to HTML...**
2. Open NEXUS and click **Import**.
3. Select the exported `.html` file.
4. Choose **Merge** to add new bookmarks, or **Replace** to swap the whole collection.

## Run locally

No build or install needed.

```sh
python3 -m http.server
```

Then open `http://localhost:8000`.
