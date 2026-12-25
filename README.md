# NEXUS

A static bookmark dashboard. No build, no backend.

![NEXUS screenshot](screenshot.png)

## Import bookmarks

1. In Firefox, open **Bookmarks Manager** (`Ctrl+Shift+O`).
2. Click **Import and Backup** → **Export Bookmarks to HTML...** and save the file.
3. Open NEXUS and click **Import**.
4. Select the exported `.html` file.
5. Choose **Merge** to add new bookmarks, or **Replace** to swap the whole collection.

Imported bookmarks and favorites are saved in your browser's local storage. **Reset** restores the default collection.

## Run locally

Open `index.html` in a browser, or serve the folder with any static server:

```sh
python3 -m http.server
```
