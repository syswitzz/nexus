(() => {
  "use strict";

  const categoryIcons = {
    All: "M3.5 3.5h5v5h-5z M11.5 3.5h5v5h-5z M3.5 11.5h5v5h-5z M11.5 11.5h5v5h-5z",
    Folder: "M2.5 5.5a1.5 1.5 0 0 1 1.5-1.5h4l2 2h6a1.5 1.5 0 0 1 1.5 1.5v7a1.5 1.5 0 0 1-1.5 1.5H4a1.5 1.5 0 0 1-1.5-1.5z M2.5 8h15",
    AI: "M10 2.5l1.8 5.7 5.7 1.8-5.7 1.8-1.8 5.7-1.8-5.7-5.7-1.8 5.7-1.8z M15.5 2v3 M14 3.5h3",
    "Social Media": "M3 4.5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2v7a2 2 0 0 1-2 2H9l-4.5 3v-3A2 2 0 0 1 3 11.5z",
    Watch: "M5 3.5l11 6.5-11 6.5z",
    "Tech & Learning": "M2.5 7L10 3l7.5 4-7.5 4z M5 8.5v4c3.5 2.5 6.5 2.5 10 0v-4 M17.5 7v5",
    Academics: "M2.5 7L10 3l7.5 4-7.5 4z M5 8.5v4c3.5 2.5 6.5 2.5 10 0v-4 M17.5 7v5",
    Read: "M3.5 4.5a2 2 0 0 1 2-2h9v13h-9a2 2 0 0 0-2 2z M5.5 2.5v13 M3.5 15.5a2 2 0 0 1 2-2h9",
    "Design & Assets": "M10 2.5l7.5 7.5-7.5 7.5L2.5 10z M10 6.5l3.5 3.5-3.5 3.5L6.5 10z",
    Utilities: "M3 6h14v10H3z M7 3h6v3H7z M7 11h6",
    "Docs & Roadmap": "M5 2.5h7l4 4v11H5z M12 2.5v4h4 M7.5 10h6 M7.5 13h6",
    "Tech Tools": "M7 4l-4.5 6L7 16 M13 4l4.5 6-4.5 6 M11.5 3l-3 14",
    "Data Engineering": "M7 4l-4.5 6L7 16 M13 4l4.5 6-4.5 6 M11.5 3l-3 14",
    "Python & Backend": "M7 4l-4.5 6L7 16 M13 4l4.5 6-4.5 6 M11.5 3l-3 14",
    DSA: "M7 4l-4.5 6L7 16 M13 4l4.5 6-4.5 6 M11.5 3l-3 14",
    Database: "M3.5 5.5c0-1.5 2.9-2.5 6.5-2.5s6.5 1 6.5 2.5-2.9 2.5-6.5 2.5-6.5-1-6.5-2.5z M3.5 5.5v9c0 1.5 2.9 2.5 6.5 2.5s6.5-1 6.5-2.5v-9 M3.5 10c0 1.5 2.9 2.5 6.5 2.5s6.5-1 6.5-2.5",
    Linux: "M3 4h14v12H3z M6 7h.01 M9 7l2 2-2 2 M12 12h2",
    Cybersecurity: "M10 2.5L16 5v5c0 4-2.5 6-6 8-3.5-2-6-4-6-8V5z M7.5 10l1.6 1.6 3.5-3.5",
    "Computer Science": "M7 4l-4.5 6L7 16 M13 4l4.5 6-4.5 6 M11.5 3l-3 14"
  };

  // Search-only hints (not rendered). Keeps search useful without UI clutter.
  const searchHints = {
    "uiverse.io": "ui components css tailwind",
    "svgrepo.com": "svg icons",
    "imgbb.com": "image hosting upload",
    "fontawesome.com": "icons",
    "slackmojis.com": "emoji slack",
    "osintframework.com": "osint security directory",
    "simplelogin.io": "email alias privacy",
    "intelbase.is": "osint search",
    "haveibeenpwned.com": "breach password security",
    "mullvad.net": "vpn ip check",
    "psychologytoday.com": "psychology article dopamine",
    "speakfluence.notion.site": "influence notes",
    "tinybuddha.com": "mindfulness article",
    "dontasktoask.com": "communication help",
    "winscp.net": "ssh keys",
    "waitbutwhy.com": "essay blog",
    "reddit.com": "reddit forum",
    "devdocs.io": "docs api reference",
    "quickref.me": "cheatsheet reference",
    "roadmap.sh": "developer roadmap learning",
    "github.com": "code repository git",
    "learn-anything.xyz": "learning map",
    "labex.io": "linux python practice labs",
    "overthewire.org": "ctf linux security wargame",
    "youtube.com": "video",
    "diagrams.net": "diagram draw flowchart",
    "fast.ai": "deep learning ai course",
    "webtoons.com": "webtoon comic manga",
    "fmhy.net": "free media tools",
    "dribbble.com": "design inspiration",
    "ui.shadcn.com": "react ui components",
    "lucide.dev": "icons",
    "awwwards.com": "web design inspiration",
    "leetcode.com": "dsa coding interview",
    "discord.com": "chat messages",
    "chatgpt.com": "ai assistant chat",
    "notebook.google.com": "ai notes research",
    "gemini.google.com": "ai assistant chat",
    "excalidraw.com": "whiteboard drawing",
    "codepen.io": "code playground frontend",
    "postman.co": "api workspace",
    "cloudflare.com": "dns hosting dashboard",
    "neon.tech": "postgres database",
    "x.com": "twitter social",
    "takeuforward.org": "dsa striver sheet"
  };

  const rootFolders = new Set(["bookmarks toolbar", "bookmarks menu", "other bookmarks", "mobile bookmarks", "bookmark bar", "favourites bar", "favorites bar", "bookmarks bar", "other favourites", "other favorites"]);
  const folderOrder = ["AI", "Social Media", "Watch", "Tech & Learning", "Academics", "Read", "Design & Assets", "Utilities", "Docs & Roadmap", "Tech Tools"];
  const subfolderOrder = {
    "Tech & Learning": ["Data Engineering", "Linux", "Python & Backend", "AI", "DSA", "Database"],
    Academics: ["Computer Science"],
    Read: ["Articles", "Manga & Manhwa"],
    Utilities: ["Cybersecurity"]
  };
  const initialBookmarks = Array.isArray(window.NEXUS_BOOKMARKS) ? window.NEXUS_BOOKMARKS : [];
  const storageKey = "nexus-bookmarks-v2";
  const favoritesKey = "nexus-favorites-v1";
  const viewKey = "nexus-view-v1";
  const canonicalPaths = [...new Set(initialBookmarks.map(item => folderParts(item).join("/")))];
  const canonicalByKey = new Map(initialBookmarks.map(item => [keyFor(item), folderParts(item).join("/")]));
  let bookmarks = loadBookmarks();
  let favorites = loadFavorites();
  let selectedCategory = "All";
  let query = "";
  let compact = localStorage.getItem(viewKey) === "compact";
  let noticeTimer;
  let pendingImport = null;
  let activeIndex = -1;
  const collapsedFolders = new Set();

  const shell = document.querySelector(".shell");
  const grid = document.querySelector("#bookmark-grid");
  const nav = document.querySelector("#category-nav");
  const search = document.querySelector("#search");
  const frequent = document.querySelector("#frequent-list");
  const count = document.querySelector("#bookmark-count");
  const frequentCount = document.querySelector("#frequent-count");
  const frequentSection = document.querySelector("#frequent-section");
  const fileInput = document.querySelector("#bookmark-file");
  const resetButton = document.querySelector("#reset-button");
  const viewToggle = document.querySelector("#view-toggle");
  const viewToggleLabel = document.querySelector("#view-toggle-label");
  const notice = document.querySelector("#notice");
  const importModal = document.querySelector("#import-modal");
  const importMeta = document.querySelector("#import-modal-meta");
  const importMergeBtn = document.querySelector("#import-merge");
  const importReplaceBtn = document.querySelector("#import-replace");
  const importCancelBtn = document.querySelector("#import-cancel");

  const resetModal = document.querySelector("#reset-modal");
  const resetConfirmBtn = document.querySelector("#reset-confirm");
  const resetCancelBtn = document.querySelector("#reset-cancel");

  const editModal = document.querySelector("#edit-modal");
  const editMeta = document.querySelector("#edit-modal-meta");
  const editTitleInput = document.querySelector("#edit-title-input");
  const editSaveBtn = document.querySelector("#edit-save");
  const editCancelBtn = document.querySelector("#edit-cancel");
  let pendingEditKey = null;

  function keyFor(bookmark) {
    return `${bookmark.url}\u0000${bookmark.title}`;
  }

  function loadBookmarks() {
    try {
      const saved = localStorage.getItem(storageKey);
      if (!saved) return canonicalizeBookmarks(initialBookmarks);
      const parsed = JSON.parse(saved);
      if (!Array.isArray(parsed) || !parsed.every(item => item && typeof item.title === "string" && typeof item.url === "string")) {
        throw new Error("Saved bookmark data is invalid.");
      }
      return canonicalizeBookmarks(parsed);
    } catch (error) {
      console.error("Could not load saved bookmarks.", error);
      return canonicalizeBookmarks(initialBookmarks);
    }
  }

  function canonicalFolder(bookmark) {
    const parts = folderParts(bookmark);
    if (!parts.length) return "";
    const path = parts.join("/");
    const byKey = canonicalByKey.get(keyFor(bookmark));
    if (byKey) return byKey;
    const exact = canonicalPaths.find(candidate => candidate.toLowerCase() === path.toLowerCase());
    if (exact) return exact;
    for (let suffix = 1; suffix <= parts.length; suffix++) {
      const tail = parts.slice(-suffix).join("/").toLowerCase();
      const matches = canonicalPaths.filter(candidate => {
        const lower = candidate.toLowerCase();
        return lower === tail || lower.endsWith(`/${tail}`);
      });
      if (matches.length === 1) return matches[0];
    }
    return path;
  }

  function canonicalizeBookmarks(items) {
    return items
      .map(item => ({ ...item, folder: canonicalFolder(item) }))
      .filter(hasCategory);
  }

  function orderedKeys(keys, parentPath = "") {
    const preferred = parentPath ? (subfolderOrder[parentPath] || []) : folderOrder;
    const rank = new Map(preferred.map((name, index) => [name.toLowerCase(), index]));
    return [...keys].sort((a, b) => {
      const left = rank.has(a.toLowerCase()) ? rank.get(a.toLowerCase()) : preferred.length;
      const right = rank.has(b.toLowerCase()) ? rank.get(b.toLowerCase()) : preferred.length;
      return left - right || a.localeCompare(b);
    });
  }

  function loadFavorites() {
    try {
      const saved = JSON.parse(localStorage.getItem(favoritesKey) || "[]");
      return Array.isArray(saved) ? saved.filter(item => typeof item === "string") : [];
    } catch (error) {
      console.error("Could not load Frequent links.", error);
      return [];
    }
  }

  function getHost(url) {
    try {
      return new URL(url).hostname.replace(/^www\./, "").toLowerCase();
    } catch {
      return "";
    }
  }

  function folderParts(bookmark) {
    const folders = (bookmark.folder || "").split("/").map(folder => folder.trim()).filter(Boolean);
    let start = 0;
    while (start < folders.length && rootFolders.has(folders[start].toLowerCase())) start++;
    return folders.slice(start);
  }

  function hasCategory(bookmark) {
    return folderParts(bookmark).length > 0;
  }

  function categoryFor(bookmark) {
    return folderParts(bookmark)[0] || "";
  }

  function relativeFolder(bookmark) {
    const parts = folderParts(bookmark);
    return parts.slice(1).join(" / ");
  }

  function makeFolderNode() {
    return { direct: [], children: new Map() };
  }

  function buildCategoryTrees(items) {
    const roots = new Map();
    for (const bookmark of items) {
      const parts = folderParts(bookmark);
      if (!parts.length) continue;
      let node = roots.get(parts[0]);
      if (!node) {
        node = makeFolderNode();
        roots.set(parts[0], node);
      }
      for (const part of parts.slice(1)) {
        let child = node.children.get(part);
        if (!child) {
          child = makeFolderNode();
          node.children.set(part, child);
        }
        node = child;
      }
      node.direct.push(bookmark);
    }
    return roots;
  }

  function countNode(node) {
    let total = node.direct.length;
    for (const child of node.children.values()) total += countNode(child);
    return total;
  }

  function appendCategoryIcon(element, category) {
    const icon = document.createElementNS("http://www.w3.org/2000/svg", "svg");
    icon.setAttribute("viewBox", "0 0 20 20");
    icon.setAttribute("aria-hidden", "true");
    icon.classList.add("category-icon");
    const path = document.createElementNS("http://www.w3.org/2000/svg", "path");
    path.setAttribute("d", categoryIcons[category] || categoryIcons.Folder);
    icon.append(path);
    element.append(icon);
  }

  function faviconFor(url) {
    const host = getHost(url);
    return host ? `https://www.google.com/s2/favicons?domain=${encodeURIComponent(host)}&sz=64` : "";
  }

  function fallbackFavicon(url, title, sizeClass = "") {
    const host = getHost(url);
    const brand = host.split(".").filter(part => !["app", "www"].includes(part)).at(0) || title;
    const initials = brand.slice(0, 2).toUpperCase();
    const hue = [...brand].reduce((total, character) => total + character.charCodeAt(0), 0) % 360;
    const fallback = document.createElement("span");
    fallback.className = `favicon favicon-fallback ${sizeClass}`.trim();
    fallback.setAttribute("aria-hidden", "true");
    fallback.textContent = host.endsWith("reddit.com") ? "r" : initials;
    fallback.style.setProperty("--icon-hue", String(hue));
    return fallback;
  }

  function makeFavicon(url, sizeClass = "", title = "") {
    const source = faviconFor(url);
    if (!source) return fallbackFavicon(url, title, sizeClass);
    const image = document.createElement("img");
    image.className = `favicon ${sizeClass}`.trim();
    image.alt = "";
    image.loading = "lazy";
    image.src = source;
    image.addEventListener("error", () => {
      image.replaceWith(fallbackFavicon(url, title, sizeClass));
    }, { once: true });
    return image;
  }

  function safeLink(bookmark) {
    if (!/^https?:\/\//i.test(bookmark.url)) return null;
    try {
      const url = new URL(bookmark.url);
      return ["http:", "https:"].includes(url.protocol) ? url.href : null;
    } catch {
      return null;
    }
  }

  function metaFor(bookmark) {
    const host = getHost(bookmark.url);
    const path = relativeFolder(bookmark);
    if (!host) return bookmark.url || "Saved link";
    return path ? `${host} · ${path}` : host;
  }

  function searchBlob(bookmark) {
    const host = getHost(bookmark.url);
    const hint = searchHints[host] || "";
    return `${bookmark.title} ${bookmark.url} ${host} ${bookmark.folder || ""} ${hint}`.toLowerCase();
  }

  function fuzzyScore(haystack, needle) {
    // returns score > 0 or 0 for no match
    if (!needle) return 1;
    const h = haystack.toLowerCase();
    const n = needle.toLowerCase().trim();
    if (!n) return 1;

    // direct substring bonus
    const idx = h.indexOf(n);
    if (idx !== -1) {
      return 100 - Math.min(idx, 40) - Math.max(0, h.length - n.length) * 0.05;
    }

    // token match (all tokens must appear as substrings or fuzzy)
    const tokens = n.split(/\s+/).filter(Boolean);
    if (!tokens.length) return 1;
    let total = 0;
    for (const token of tokens) {
      const tIdx = h.indexOf(token);
      if (tIdx !== -1) {
        total += 30 - Math.min(tIdx, 20);
        continue;
      }
      // subsequence fuzzy
      const sub = subsequenceScore(h, token);
      if (sub > 0) {
        total += sub;
        continue;
      }
      // small typo tolerance (edit distance) against words
      const typo = typoScore(h, token);
      if (typo > 0) {
        total += typo;
        continue;
      }
      return 0;
    }
    return total;
  }

  function subsequenceScore(haystack, needle) {
    let i = 0;
    let gaps = 0;
    let first = -1;
    for (let j = 0; j < haystack.length && i < needle.length; j++) {
      if (haystack[j] === needle[i]) {
        if (first === -1) first = j;
        i++;
      } else if (first !== -1) {
        gaps++;
      }
    }
    if (i !== needle.length) return 0;
    // tighter match is better
    const span = (first === -1 ? 0 : (i + gaps));
    return Math.max(1, 14 - gaps * 0.3 - Math.max(0, first - 10) * 0.1 - Math.max(0, span - needle.length) * 0.2);
  }

  function typoScore(haystack, token) {
    if (token.length < 4) return 0;
    const words = haystack.split(/[^a-z0-9]+/).filter(w => w.length >= 3);
    let best = Infinity;
    for (const word of words) {
      const d = boundedLevenshtein(token, word, 2);
      if (d < best) best = d;
    }
    if (best <= 1) return 10;
    if (best === 2 && token.length >= 5) return 6;
    return 0;
  }

  function boundedLevenshtein(a, b, max) {
    if (Math.abs(a.length - b.length) > max) return max + 1;
    const prev = new Array(b.length + 1);
    const curr = new Array(b.length + 1);
    for (let j = 0; j <= b.length; j++) prev[j] = j;
    for (let i = 1; i <= a.length; i++) {
      curr[0] = i;
      let rowMin = curr[0];
      for (let j = 1; j <= b.length; j++) {
        const cost = a[i - 1] === b[j - 1] ? 0 : 1;
        curr[j] = Math.min(prev[j] + 1, curr[j - 1] + 1, prev[j - 1] + cost);
        if (curr[j] < rowMin) rowMin = curr[j];
      }
      if (rowMin > max) return max + 1;
      for (let j = 0; j <= b.length; j++) prev[j] = curr[j];
    }
    return prev[b.length];
  }

  function scoreBookmark(bookmark, q) {
    if (!q) return 1;
    const host = getHost(bookmark.url);
    const title = (bookmark.title || "").toLowerCase();
    const url = (bookmark.url || "").toLowerCase();
    const folder = (bookmark.folder || "").toLowerCase();
    const hint = (searchHints[host] || "").toLowerCase();
    const blob = `${title} ${url} ${host} ${folder} ${hint}`;

    // fast reject: all tokens must have some signal
    const tokens = q.toLowerCase().trim().split(/\s+/).filter(Boolean);
    if (!tokens.length) return 1;
    for (const token of tokens) {
      const inBlob = blob.includes(token) || subsequenceScore(blob, token) > 0 || typoScore(blob, token) > 0;
      if (!inBlob) return 0;
    }

    let score = 0;
    score += fuzzyScore(title, q) * 4;
    score += fuzzyScore(host, q) * 3;
    score += fuzzyScore(url, q) * 1.5;
    score += fuzzyScore(folder, q) * 1.2;
    score += fuzzyScore(hint, q) * 1.2;
    // small bonus for prefix match on title
    const lq = q.toLowerCase().trim();
    if (title.startsWith(lq)) score += 25;
    if (host.startsWith(lq)) score += 15;
    return score;
  }

  function makeBookmarkRow(bookmark, index) {
    const key = keyFor(bookmark);
    const row = document.createElement("div");
    row.className = "bookmark-row";
    row.dataset.index = String(index);
    row.tabIndex = -1;
    const link = safeLink(bookmark);
    if (!link) row.classList.add("browser-only");
    row.append(makeFavicon(bookmark.url, "", bookmark.title));

    const copy = document.createElement("div");
    copy.className = "bookmark-copy";
    if (link) {
      const anchor = document.createElement("a");
      anchor.className = "bookmark-link";
      anchor.href = link;
      anchor.target = "_blank";
      anchor.rel = "noopener noreferrer";
      anchor.textContent = bookmark.title;
      anchor.title = bookmark.title;
      copy.append(anchor);
    } else {
      const title = document.createElement("span");
      title.className = "bookmark-link";
      title.textContent = bookmark.title;
      title.title = `${bookmark.title} — ${bookmark.url}`;
      copy.append(title);
    }

    const meta = document.createElement("span");
    meta.className = "bookmark-meta";
    meta.textContent = metaFor(bookmark);
    meta.title = meta.textContent;
    copy.append(meta);
    row.append(copy);

    const actions = document.createElement("div");
    actions.className = "card-actions";

    const editBtn = document.createElement("button");
    editBtn.className = "icon-action";
    editBtn.type = "button";
    editBtn.dataset.editKey = key;
    editBtn.title = "Edit title";
    editBtn.setAttribute("aria-label", `Edit title: ${bookmark.title}`);
    editBtn.innerHTML = '<svg class="btn-icon" viewBox="0 0 20 20" aria-hidden="true" focusable="false"><path d="M4 13.5V16h2.5l7.7-7.7-2.5-2.5L4 13.5zm9.8-8.8 1.5-1.5 2.5 2.5-1.5 1.5-2.5-2.5z" fill="currentColor"/></svg>';
    actions.append(editBtn);

    if (link) {
      const star = document.createElement("button");
      const pinned = favorites.includes(key);
      star.className = "favorite-button";
      star.type = "button";
      star.textContent = pinned ? "★" : "☆";
      star.setAttribute("aria-pressed", String(pinned));
      star.setAttribute("aria-label", `${pinned ? "Remove from" : "Add to"} Frequent: ${bookmark.title}`);
      star.dataset.bookmarkKey = key;
      star.title = pinned ? "Remove from Frequent" : "Add to Frequent";
      actions.append(star);
    }
    row.append(actions);
    return row;
  }

  function renderFrequent() {
    frequent.replaceChildren();
    const pinned = bookmarks.filter(item => favorites.includes(keyFor(item)) && safeLink(item));
    frequentCount.textContent = String(pinned.length);
    if (!pinned.length) return;
    for (const bookmark of pinned) {
      const item = document.createElement("div");
      item.className = "frequent-item";

      const anchor = document.createElement("a");
      anchor.className = "frequent-link-wrap";
      anchor.href = safeLink(bookmark);
      anchor.target = "_blank";
      anchor.rel = "noopener noreferrer";
      anchor.title = bookmark.title;
      anchor.style.display = "inline-flex";
      anchor.style.alignItems = "center";
      anchor.style.gap = "8px";
      anchor.style.minWidth = "0";
      anchor.style.color = "inherit";
      anchor.style.textDecoration = "none";
      anchor.append(makeFavicon(bookmark.url, "", bookmark.title));
      const label = document.createElement("span");
      label.className = "frequent-label";
      label.textContent = bookmark.title;
      anchor.append(label);
      item.append(anchor);

      const remove = document.createElement("button");
      remove.type = "button";
      remove.className = "frequent-remove";
      remove.dataset.frequentRemove = keyFor(bookmark);
      remove.setAttribute("aria-label", `Remove ${bookmark.title} from Frequent`);
      remove.title = "Remove from Frequent";
      remove.textContent = "×";
      item.append(remove);

      frequent.append(item);
    }
  }

  function renderNav() {
    nav.replaceChildren();
    nav.append(makeCategoryButton("All", bookmarks.length));
    const trees = buildCategoryTrees(bookmarks);
    for (const category of orderedKeys([...trees.keys()])) {
      nav.append(makeCategoryButton(category, countNode(trees.get(category))));
    }
  }

  function makeCategoryButton(category, amount) {
    const button = document.createElement("button");
    button.type = "button";
    button.className = "category-chip";
    button.setAttribute("aria-pressed", String(selectedCategory === category));
    button.dataset.category = category;
    button.style.setProperty("--folder-hue", String(hueFor(category)));
    appendCategoryIcon(button, category);
    const label = document.createElement("span");
    label.className = "chip-label";
    label.textContent = category === "All" ? "All bookmarks" : category;
    const total = document.createElement("span");
    total.className = "chip-count";
    total.textContent = String(amount);
    button.append(label, total);
    return button;
  }

  function hueFor(category) {
    if (category === "All") return 150;
    return [...category].reduce((hue, character) => (hue * 31 + character.charCodeAt(0)) % 360, 7);
  }

  function getFiltered() {
    const q = query.trim().toLowerCase();
    const filtered = [];
    for (const bookmark of bookmarks) {
      const matchesCategory = selectedCategory === "All" || categoryFor(bookmark) === selectedCategory;
      if (!matchesCategory) continue;
      const score = scoreBookmark(bookmark, q);
      if (score > 0) filtered.push({ bookmark, score });
    }
    if (q) filtered.sort((a, b) => b.score - a.score || a.bookmark.title.localeCompare(b.bookmark.title));
    return filtered.map(item => item.bookmark);
  }

  function renderGrid() {
    grid.replaceChildren();
    activeIndex = -1;
    const filtered = getFiltered();
    const q = query.trim();
    const hasFavorites = bookmarks.some(item => favorites.includes(keyFor(item)) && safeLink(item));
    frequentSection.hidden = selectedCategory !== "All" || Boolean(q) || !hasFavorites;

    if (!filtered.length) {
      if (!q && selectedCategory !== "All") {
        grid.append(makeEmptySection(selectedCategory));
        return;
      }
      const empty = document.createElement("p");
      empty.className = "no-results";
      empty.textContent = q ? `No bookmarks match “${query.trim()}”.` : "No bookmarks in this category yet.";
      grid.append(empty);
      return;
    }

    if (q) {
      grid.append(makeSearchResultsSection(filtered, q));
      return;
    }

    const trees = buildCategoryTrees(filtered);
    const counter = { index: 0 };
    for (const category of orderedKeys([...trees.keys()])) {
      grid.append(makeCategorySection(category, trees.get(category), counter));
    }
  }

  function makeSearchResultsSection(items, q) {
    const section = document.createElement("section");
    section.className = "category-section";
    section.style.setProperty("--folder-hue", "150");

    const heading = document.createElement("div");
    heading.className = "section-heading category-heading";
    const wrap = document.createElement("div");
    wrap.className = "section-title-wrap";
    appendCategoryIcon(wrap, "All");
    const title = document.createElement("h2");
    title.textContent = `Results for “${q}”`;
    const countPill = document.createElement("span");
    countPill.className = "count-pill";
    countPill.textContent = String(items.length);
    wrap.append(title, countPill);
    heading.append(wrap);
    section.append(heading);

    const list = document.createElement("div");
    list.className = "bookmark-list";
    items.forEach((bookmark, index) => list.append(makeBookmarkRow(bookmark, index)));
    section.append(list);
    return section;
  }

  function makeEmptySection(category) {
    const section = document.createElement("section");
    section.className = "category-section";
    section.dataset.category = category;
    section.style.setProperty("--folder-hue", String(hueFor(category)));
    section.append(makeCategoryHeading(category, 0));
    const empty = document.createElement("p");
    empty.className = "empty-category";
    empty.textContent = "No bookmarks in this category.";
    section.append(empty);
    return section;
  }

  function makeCategoryHeading(category, amount) {
    const heading = document.createElement("div");
    heading.className = "section-heading category-heading";
    const wrap = document.createElement("div");
    wrap.className = "section-title-wrap";
    appendCategoryIcon(wrap, category);
    const title = document.createElement("h2");
    title.textContent = category;
    const countPill = document.createElement("span");
    countPill.className = "count-pill";
    countPill.textContent = String(amount);
    wrap.append(title, countPill);
    heading.append(wrap);
    return heading;
  }

  function makeCategorySection(category, node, counter) {
    const section = document.createElement("section");
    section.className = "category-section";
    section.dataset.category = category;
    section.style.setProperty("--folder-hue", String(hueFor(category)));
    section.append(makeCategoryHeading(category, countNode(node)));
    section.append(makeFolderContent(node, category, counter));
    return section;
  }

  function makeFolderContent(node, path, counter) {
    const fragment = document.createDocumentFragment();
    if (node.direct.length) {
      const list = document.createElement("div");
      list.className = "bookmark-list";
      for (const bookmark of node.direct) {
        list.append(makeBookmarkRow(bookmark, counter.index++));
      }
      fragment.append(list);
    }
    for (const folder of orderedKeys([...node.children.keys()], path)) {
      const child = node.children.get(folder);
      if (!countNode(child)) continue;
      const folderPath = `${path}/${folder}`;
      const group = document.createElement("div");
      group.className = "subfolder-group";
      const collapsed = collapsedFolders.has(folderPath);
      if (collapsed) group.classList.add("is-collapsed");
      const toggle = makeSubfolderToggle(folder, countNode(child), folderPath, collapsed);
      const content = document.createElement("div");
      content.className = "subfolder-content";
      content.append(makeFolderContent(child, folderPath, counter));
      group.append(toggle, content);
      fragment.append(group);
    }
    return fragment;
  }

  function makeSubfolderToggle(name, amount, folderPath, collapsed) {
    const button = document.createElement("button");
    button.type = "button";
    button.className = "subfolder-toggle";
    button.dataset.subfolderToggle = folderPath;
    button.setAttribute("aria-expanded", String(!collapsed));
    const caret = document.createElement("span");
    caret.className = "subfolder-caret";
    caret.setAttribute("aria-hidden", "true");
    const label = document.createElement("span");
    label.className = "subfolder-name";
    label.textContent = name;
    const total = document.createElement("span");
    total.className = "subfolder-count";
    total.textContent = String(amount);
    button.append(caret, label, total);
    return button;
  }

  function applyView() {
    shell.classList.toggle("is-compact", compact);
    viewToggle.setAttribute("aria-pressed", String(compact));
    viewToggle.setAttribute("aria-label", compact ? "Switch to comfortable view" : "Switch to compact view");
    viewToggle.title = compact ? "Comfortable view" : "Compact view";
    viewToggleLabel.textContent = compact ? "Comfortable" : "Compact";
  }

  function render() {
    applyView();
    renderNav();
    renderFrequent();
    renderGrid();
    const available = bookmarks.filter(item => safeLink(item)).length;
    count.textContent = `${available} links`;
    resetButton.hidden = !localStorage.getItem(storageKey);
    document.querySelector("#updated-note").textContent = localStorage.getItem(storageKey)
      ? "Saved in this browser"
      : "Default bookmarks · stored locally";
  }

  function showNotice(message) {
    notice.textContent = message;
    notice.classList.add("is-visible");
    clearTimeout(noticeTimer);
    noticeTimer = setTimeout(() => notice.classList.remove("is-visible"), 2600);
  }

  function normalizeUrl(url) {
    try {
      const u = new URL(url);
      u.hash = "";
      // normalize trailing slash (except root)
      if (u.pathname.length > 1 && u.pathname.endsWith("/")) u.pathname = u.pathname.slice(0, -1);
      return u.href;
    } catch {
      return (url || "").trim();
    }
  }

  function dedupeBookmarks(items) {
    const seen = new Set();
    const out = [];
    for (const item of items) {
      const key = normalizeUrl(item.url) + "\u0000" + (item.title || "").trim().toLowerCase();
      if (seen.has(key)) continue;
      seen.add(key);
      out.push(item);
    }
    return out;
  }

  function mergeBookmarks(existing, incoming) {
    const merged = existing.slice();
    const seen = new Set(existing.map(item => normalizeUrl(item.url) + "\u0000" + (item.title || "").trim().toLowerCase()));
    let added = 0;
    for (const item of incoming) {
      const key = normalizeUrl(item.url) + "\u0000" + (item.title || "").trim().toLowerCase();
      if (seen.has(key)) continue;
      seen.add(key);
      merged.push(item);
      added++;
    }
    return { merged, added };
  }

  function parseBookmarkExport(source) {
    const tokens = source.match(/<[^>]*>|[^<]+/g) || [];
    const parsed = [];
    const folderStack = [];
    const decoder = document.createElement("textarea");
    let pendingFolder = null;
    let folderText = null;
    let currentLink = null;

    function decodeHtml(value) {
      decoder.innerHTML = value;
      return decoder.value;
    }

    for (const token of tokens) {
      const tag = token.match(/^<\s*(\/?)\s*([a-z0-9]+)\b([^>]*)>/i);
      if (!tag) {
        if (currentLink) currentLink.title += token;
        else if (folderText !== null) folderText += token;
        continue;
      }

      const closing = tag[1] === "/";
      const name = tag[2].toLowerCase();
      if (currentLink) {
        if (closing && name === "a") {
          const title = decodeHtml(currentLink.title).trim();
          const url = decodeHtml(currentLink.url).trim();
          if (title && /^https?:\/\//i.test(url)) {
            parsed.push({ title, url, folder: currentLink.folder });
          }
          currentLink = null;
        }
        continue;
      }
      if (folderText !== null) {
        if (closing && name === "h3") {
          pendingFolder = decodeHtml(folderText).trim();
          folderText = null;
        } else if (closing && (name === "h1" || name === "h2")) {
          // ignore top-level headings
          folderText = null;
        }
        continue;
      }
      if (!closing && name === "h3") {
        folderText = "";
      } else if (!closing && name === "a") {
        const href = tag[3].match(/\bhref\s*=\s*(?:"([^"]*)"|'([^']*)'|([^\s>]+))/i);
        const url = href && (href[1] ?? href[2] ?? href[3]);
        if (url) currentLink = { title: "", url, folder: folderStack.filter(Boolean).join("/") };
      } else if (!closing && name === "dl") {
        folderStack.push(pendingFolder ?? "");
        pendingFolder = null;
      } else if (closing && name === "dl" && folderStack.length) {
        folderStack.pop();
      } else if (!closing && (name === "dt" || name === "p" || name === "li")) {
        // structure markers, no-op
      }
    }
    return parsed;
  }

  function getRows() {
    return [...grid.querySelectorAll(".bookmark-row")];
  }

  function setActiveIndex(next) {
    const rows = getRows();
    if (!rows.length) {
      activeIndex = -1;
      return;
    }
    const max = rows.length - 1;
    activeIndex = Math.max(0, Math.min(max, next));
    rows.forEach((row, i) => {
      const on = i === activeIndex;
      row.classList.toggle("is-active", on);
      if (on) row.scrollIntoView({ block: "nearest" });
    });
  }

  function moveActive(delta) {
    const rows = getRows();
    if (!rows.length) return;
    if (activeIndex === -1) {
      setActiveIndex(delta > 0 ? 0 : rows.length - 1);
      return;
    }
    setActiveIndex(activeIndex + delta);
  }

  function openActive() {
    const rows = getRows();
    const row = rows[activeIndex];
    if (!row) return;
    const link = row.querySelector("a.bookmark-link");
    if (link) link.click();
  }

  function openImportModal(items) {
    pendingImport = items;
    importMeta.textContent = `${items.length} bookmark${items.length === 1 ? "" : "s"} found in file`;
    importModal.hidden = false;
    importMergeBtn.focus();
  }

  function closeImportModal() {
    pendingImport = null;
    importModal.hidden = true;
  }

  function commitImport(mode) {
    if (!pendingImport) return;
    const incoming = dedupeBookmarks(canonicalizeBookmarks(pendingImport));
    if (!incoming.length) {
      showNotice("No valid bookmarks found in that file.");
      closeImportModal();
      return;
    }

    if (mode === "replace") {
      bookmarks = incoming;
      favorites = favorites.filter(key => bookmarks.some(item => keyFor(item) === key));
      localStorage.setItem(storageKey, JSON.stringify(bookmarks));
      localStorage.setItem(favoritesKey, JSON.stringify(favorites));
      selectedCategory = "All";
      search.value = "";
      query = "";
      render();
      showNotice(`Replaced collection with ${bookmarks.length} bookmarks`);
    } else {
      const { merged, added } = mergeBookmarks(bookmarks, incoming);
      bookmarks = merged;
      localStorage.setItem(storageKey, JSON.stringify(bookmarks));
      render();
      showNotice(added ? `Merged ${added} new bookmark${added === 1 ? "" : "s"}` : "No new bookmarks to merge");
    }
    closeImportModal();
  }

  function openEditModal(key) {
    const bookmark = bookmarks.find(item => keyFor(item) === key);
    if (!bookmark) return;
    pendingEditKey = key;
    editMeta.textContent = getHost(bookmark.url) || bookmark.url;
    editTitleInput.value = bookmark.title;
    editModal.hidden = false;
    editTitleInput.focus();
    editTitleInput.select();
  }

  function closeEditModal() {
    pendingEditKey = null;
    editModal.hidden = true;
  }

  function commitEdit() {
    if (!pendingEditKey) return;
    const bookmark = bookmarks.find(item => keyFor(item) === pendingEditKey);
    if (!bookmark) { closeEditModal(); return; }
    const nextTitle = editTitleInput.value.trim();
    if (!nextTitle) {
      editTitleInput.focus();
      return;
    }
    const oldKey = keyFor(bookmark);
    bookmark.title = nextTitle;
    const newKey = keyFor(bookmark);
    if (oldKey !== newKey) {
      favorites = favorites.map(item => item === oldKey ? newKey : item);
      localStorage.setItem(favoritesKey, JSON.stringify(favorites));
    }
    localStorage.setItem(storageKey, JSON.stringify(bookmarks));
    closeEditModal();
    render();
    showNotice("Bookmark updated");
  }

  function openResetModal() {
    resetModal.hidden = false;
    resetConfirmBtn.focus();
  }

  function closeResetModal() {
    resetModal.hidden = true;
  }

  function doReset() {
    localStorage.removeItem(storageKey);
    localStorage.removeItem(favoritesKey);
    bookmarks = canonicalizeBookmarks(initialBookmarks.slice());
    favorites = [];
    selectedCategory = "All";
    search.value = "";
    query = "";
    render();
    closeResetModal();
    showNotice("Restored the default bookmarks");
  }

  function anyModalOpen() {
    return !importModal.hidden || !resetModal.hidden || !editModal.hidden;
  }

  function closeTopModal() {
    if (!editModal.hidden) return closeEditModal();
    if (!resetModal.hidden) return closeResetModal();
    if (!importModal.hidden) return closeImportModal();
  }

  // Events
  frequent.addEventListener("click", event => {
    const remove = event.target.closest("button[data-frequent-remove]");
    if (!remove) return;
    event.preventDefault();
    event.stopPropagation();
    const key = remove.dataset.frequentRemove;
    favorites = favorites.filter(item => item !== key);
    localStorage.setItem(favoritesKey, JSON.stringify(favorites));
    render();
    showNotice("Removed from Frequent");
  });

  nav.addEventListener("click", event => {
    const button = event.target.closest("button[data-category]");
    if (!button) return;
    selectedCategory = button.dataset.category;
    render();
  });

  search.addEventListener("input", () => {
    query = search.value;
    renderGrid();
  });

  grid.addEventListener("click", event => {
    const toggle = event.target.closest("button[data-subfolder-toggle]");
    if (toggle) {
      const folderPath = toggle.dataset.subfolderToggle;
      const group = toggle.closest(".subfolder-group");
      const collapsed = group.classList.toggle("is-collapsed");
      toggle.setAttribute("aria-expanded", String(!collapsed));
      if (collapsed) collapsedFolders.add(folderPath);
      else collapsedFolders.delete(folderPath);
      return;
    }

    const editBtn = event.target.closest("button[data-edit-key]");
    if (editBtn) {
      event.preventDefault();
      event.stopPropagation();
      openEditModal(editBtn.dataset.editKey);
      return;
    }

    const star = event.target.closest("button[data-bookmark-key]");
    if (star) {
      event.preventDefault();
      event.stopPropagation();
      const key = star.dataset.bookmarkKey;
      favorites = favorites.includes(key) ? favorites.filter(item => item !== key) : [...favorites, key];
      localStorage.setItem(favoritesKey, JSON.stringify(favorites));
      render();
      showNotice(favorites.includes(key) ? "Added to Frequent" : "Removed from Frequent");
      return;
    }

    // Make the whole card clickable (except when clicking an actual link)
    const row = event.target.closest(".bookmark-row");
    if (row && !event.target.closest("a.bookmark-link")) {
      const link = row.querySelector("a.bookmark-link");
      if (link) link.click();
    }
  });

  // Keyboard navigation for rows
  grid.addEventListener("mousemove", event => {
    const row = event.target.closest(".bookmark-row");
    if (!row) return;
    const rows = getRows();
    const idx = rows.indexOf(row);
    if (idx !== -1 && idx !== activeIndex) {
      activeIndex = idx;
      rows.forEach((r, i) => r.classList.toggle("is-active", i === activeIndex));
    }
  });

  fileInput.addEventListener("change", async () => {
    const file = fileInput.files?.[0];
    if (!file) return;
    try {
      const parsed = parseBookmarkExport(await file.text());
      const cleaned = dedupeBookmarks(canonicalizeBookmarks(parsed));
      if (!cleaned.length) throw new Error("No bookmarks were found in that file.");
      openImportModal(parsed);
    } catch (error) {
      console.error("Bookmark import failed.", error);
      showNotice(error.message || "Could not import that bookmark file.");
    } finally {
      fileInput.value = "";
    }
  });

  resetButton.addEventListener("click", openResetModal);

  viewToggle.addEventListener("click", () => {
    compact = !compact;
    localStorage.setItem(viewKey, compact ? "compact" : "comfortable");
    applyView();
  });

  importMergeBtn.addEventListener("click", () => commitImport("merge"));
  importReplaceBtn.addEventListener("click", () => commitImport("replace"));
  importCancelBtn.addEventListener("click", closeImportModal);
  importModal.addEventListener("click", event => {
    if (event.target.closest('[data-modal-close]')) closeImportModal();
  });

  resetConfirmBtn.addEventListener("click", doReset);
  resetCancelBtn.addEventListener("click", closeResetModal);
  resetModal.addEventListener("click", event => {
    if (event.target.closest('[data-modal-close="reset"]')) closeResetModal();
  });

  editSaveBtn.addEventListener("click", commitEdit);
  editCancelBtn.addEventListener("click", closeEditModal);
  editModal.addEventListener("click", event => {
    if (event.target.closest('[data-modal-close="edit"]')) closeEditModal();
  });
  editTitleInput.addEventListener("keydown", event => {
    if (event.key === "Enter") {
      event.preventDefault();
      commitEdit();
    }
  });

  document.addEventListener("keydown", event => {
    if (anyModalOpen()) {
      if (event.key === "Escape") {
        event.preventDefault();
        closeTopModal();
      }
      return;
    }

    const tag = (document.activeElement && document.activeElement.tagName) || "";
    const typing = ["INPUT", "TEXTAREA", "SELECT"].includes(tag) || (document.activeElement && document.activeElement.isContentEditable);

    if (event.key === "/" && !event.ctrlKey && !event.metaKey && !event.altKey) {
      if (!typing) {
        event.preventDefault();
        search.focus();
        search.select();
      }
      return;
    }

    if (event.key === "Escape") {
      if (document.activeElement === search || query.trim()) {
        event.preventDefault();
        search.value = "";
        query = "";
        renderGrid();
        search.blur();
      }
      return;
    }

    if (typing) return;

    if (event.key === "ArrowDown") {
      event.preventDefault();
      moveActive(1);
      return;
    }
    if (event.key === "ArrowUp") {
      event.preventDefault();
      moveActive(-1);
      return;
    }
    if (event.key === "Enter" && activeIndex !== -1) {
      // avoid hijacking buttons/links
      const activeEl = document.activeElement;
      if (activeEl && activeEl !== document.body && activeEl.tagName !== "A") return;
      event.preventDefault();
      openActive();
    }
  });

  // keep active index in sync when search focused and using arrows
  search.addEventListener("keydown", event => {
    if (importModal.hidden && (event.key === "ArrowDown" || event.key === "ArrowUp")) {
      event.preventDefault();
      moveActive(event.key === "ArrowDown" ? 1 : -1);
    } else if (event.key === "Enter" && activeIndex !== -1) {
      const rows = getRows();
      if (rows[activeIndex]) {
        event.preventDefault();
        openActive();
      }
    } else if (event.key === "Escape") {
      event.preventDefault();
      search.value = "";
      query = "";
      renderGrid();
      search.blur();
    }
  });

  render();
})();
