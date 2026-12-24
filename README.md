# NEXUS

A static, dark-first bookmark dashboard populated from the Firefox export in `bookmarks.js`.

## Run

Open `index.html` directly in a browser, or serve this folder with any static web server. No build step or package install is required.

Use **Import export** to select a Firefox `bookmarks.html` file. Top-level folders (below Firefox's root containers such as **Bookmarks Toolbar**) become categories, and their subfolders render as nested groups inside each category — for example **Read** contains **Articles** and **Manga & Manhwa**, **Tech & Learning** contains its six subfolders, and **Utilities** contains **Cybersecurity**. Categories always appear in a fixed order (AI, Social Media, Watch, Tech & Learning, Academics, Read, Design & Assets, Utilities, Docs & Roadmap, Tech Tools), with each category's subfolders in their fixed order too; imported paths are normalized to this hierarchy regardless of export order, and any new folders are appended. Root-level shortcuts and uncategorized bookmarks are ignored. The imported list and Frequent pins are saved in that browser's local storage; **Reset** restores the included export.

Favicons and the Inter font load from Google-hosted services when online. The dashboard and bookmark data are otherwise static.
