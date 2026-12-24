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
  const descriptions = {
    "uiverse.io": "Community-built UI components",
    "svgrepo.com": "SVG icon library",
    "imgbb.com": "Image hosting",
    "fontawesome.com": "Icon search",
    "slackmojis.com": "Custom Slack emoji",
    "osintframework.com": "OSINT resource directory",
    "simplelogin.io": "Email alias dashboard",
    "intelbase.is": "OSINT search",
    "haveibeenpwned.com": "Breach exposure checker",
    "mullvad.net": "Public IP check",
    "psychologytoday.com": "Psychology article",
    "speakfluence.notion.site": "Influence notes",
    "tinybuddha.com": "Personal growth article",
    "dontasktoask.com": "Asking for help guide",
    "winscp.net": "SSH key reference",
    "waitbutwhy.com": "Long-form essays",
    "weebcentral.com": "Manga chapter",
    "reddit.com": "Reddit discussion",
    "devdocs.io": "API documentation",
    "quickref.me": "Programming cheatsheets",
    "roadmap.sh": "Developer learning paths",
    "github.com": "GitHub",
    "learn-anything.xyz": "Curated knowledge maps",
    "labex.io": "Interactive learning resources",
    "overthewire.org": "Linux security wargame",
    "youtube.com": "Video lesson",
    "cloudskillsboost.google": "Google Cloud learning",
    "15445.courses.cs.cmu.edu": "Database systems course",
    "pythonguis.com": "PyQt development guide",
    "ankus.dev": "DevOps guide",
    "diagrams.net": "Diagram editor",
    "fast.ai": "Practical deep learning course",
    "threadlocked.xyz": "Reading bookmark",
    "webtoons.com": "Webtoon episode",
    "theclimber.club": "Manga chapter",
    "ipoji.com": "Saved resource",
    "fmhy.net": "Free media resource guide",
    "uplimit.com": "Databricks course",
    "dribbble.com": "Design inspiration gallery",
    "ui.shadcn.com": "React component library",
    "lucide.dev": "Icon library",
    "awwwards.com": "Web design awards",
    "dailysql.in": "SQL practice problemset",
    "leetcode.com": "Coding practice profile",
    "daily.dev": "Developer news feed",
    "discord.com": "Discord messages",
    "chatgpt.com": "ChatGPT assistant",
    "notebook.google.com": "AI research notebook",
    "flow.google.com": "AI creative studio",
    "aistudio.google.com": "Google AI Studio",
    "excalidraw.com": "Collaborative whiteboard",
    "codepen.io": "Code playground",
    "postman.co": "API workspace",
    "cloudflare.com": "Cloudflare dashboard",
    "neon.tech": "Postgres console",
    "x.com": "X feed",
    "gemini.google.com": "Gemini assistant",
    "takeuforward.org": "DSA course sheet"
  };
  const rootFolders = new Set(["bookmarks toolbar", "bookmarks menu", "other bookmarks", "mobile bookmarks"]);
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
  const canonicalPaths = [...new Set(initialBookmarks.map(item => folderParts(item).join("/")))];
  const canonicalByKey = new Map(initialBookmarks.map(item => [keyFor(item), folderParts(item).join("/")]));
  let bookmarks = loadBookmarks();
  let favorites = loadFavorites();
  let selectedCategory = "All";
  let query = "";
  let noticeTimer;
  const collapsedFolders = new Set();

  const grid = document.querySelector("#bookmark-grid");
  const nav = document.querySelector("#category-nav");
  const search = document.querySelector("#search");
  const frequent = document.querySelector("#frequent-list");
  const count = document.querySelector("#bookmark-count");
  const frequentCount = document.querySelector("#frequent-count");
  const frequentSection = document.querySelector("#frequent-section");
  const fileInput = document.querySelector("#bookmark-file");
  const resetButton = document.querySelector("#reset-button");
  const notice = document.querySelector("#notice");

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
      return left - right;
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

  function descriptionFor(bookmark) {
    const parts = getHost(bookmark.url).split(".");
    for (let index = 0; index < parts.length - 1; index++) {
      const domain = parts.slice(index).join(".");
      if (descriptions[domain]) return descriptions[domain];
    }
    return "Saved website";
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

  function makeBookmarkRow(bookmark) {
    const key = keyFor(bookmark);
    const row = document.createElement("div");
    row.className = "bookmark-row";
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
    const description = document.createElement("span");
    description.className = "bookmark-description";
    description.textContent = link ? descriptionFor(bookmark) : "Firefox-only shortcut · " + bookmark.url;
    description.title = description.textContent;
    copy.append(description);
    row.append(copy);

    if (link) {
      const star = document.createElement("button");
      const pinned = favorites.includes(key);
      star.className = "favorite-button";
      star.type = "button";
      star.textContent = "☆";
      star.setAttribute("aria-pressed", String(pinned));
      star.setAttribute("aria-label", `${pinned ? "Remove from" : "Add to"} Frequent: ${bookmark.title}`);
      star.dataset.bookmarkKey = key;
      row.append(star);
    }
    return row;
  }

  function renderFrequent() {
    frequent.replaceChildren();
    const pinned = bookmarks.filter(item => favorites.includes(keyFor(item)) && safeLink(item));
    frequentCount.textContent = String(pinned.length);
    if (!pinned.length) {
      return;
    }
    for (const bookmark of pinned) {
      const anchor = document.createElement("a");
      anchor.className = "frequent-item";
      anchor.href = safeLink(bookmark);
      anchor.target = "_blank";
      anchor.rel = "noopener noreferrer";
      anchor.title = bookmark.title;
      anchor.append(makeFavicon(bookmark.url, "", bookmark.title));
      const label = document.createElement("span");
      label.textContent = bookmark.title;
      anchor.append(label);
      frequent.append(anchor);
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

  function renderGrid() {
    grid.replaceChildren();
    const filtered = bookmarks.filter(bookmark => {
      const matchesCategory = selectedCategory === "All" || categoryFor(bookmark) === selectedCategory;
      const haystack = `${bookmark.title} ${bookmark.url} ${bookmark.folder || ""}`.toLowerCase();
      return matchesCategory && (!query || haystack.includes(query));
    });
    const hasFavorites = bookmarks.some(item => favorites.includes(keyFor(item)) && safeLink(item));
    frequentSection.hidden = selectedCategory !== "All" || Boolean(query) || !hasFavorites;
    if (!filtered.length) {
      if (!query && selectedCategory !== "All") {
        grid.append(makeEmptySection(selectedCategory));
        return;
      }
      const empty = document.createElement("p");
      empty.className = "no-results";
      empty.textContent = query ? "No bookmarks match that search." : "No bookmarks in this category yet.";
      grid.append(empty);
      return;
    }
    const trees = buildCategoryTrees(filtered);
    for (const category of orderedKeys([...trees.keys()])) {
      grid.append(makeCategorySection(category, trees.get(category)));
    }
  }

  function makeEmptySection(category) {
    const section = document.createElement("section");
    section.className = "category-section";
    section.dataset.category = category;
    section.append(makeCategoryHeading(category, 0));
    const empty = document.createElement("p");
    empty.className = "empty-category";
    empty.textContent = "No bookmarks in this export.";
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

  function makeCategorySection(category, node) {
    const section = document.createElement("section");
    section.className = "category-section";
    section.dataset.category = category;
    section.style.setProperty("--folder-hue", String(hueFor(category)));
    section.append(makeCategoryHeading(category, countNode(node)));
    section.append(makeFolderContent(node, category));
    return section;
  }

  function makeFolderContent(node, path) {
    const fragment = document.createDocumentFragment();
    if (node.direct.length) {
      const list = document.createElement("div");
      list.className = "bookmark-list";
      for (const bookmark of node.direct) list.append(makeBookmarkRow(bookmark));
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
      content.append(makeFolderContent(child, folderPath));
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

  function render() {
    renderNav();
    renderFrequent();
    renderGrid();
    const available = bookmarks.filter(item => safeLink(item)).length;
    count.textContent = `${available} links`;
    resetButton.hidden = !localStorage.getItem(storageKey);
    document.querySelector("#updated-note").textContent = localStorage.getItem(storageKey)
      ? "Imported list saved in this browser"
      : "Original Firefox export · stored locally";
  }

  function showNotice(message) {
    notice.textContent = message;
    notice.classList.add("is-visible");
    clearTimeout(noticeTimer);
    noticeTimer = setTimeout(() => notice.classList.remove("is-visible"), 2600);
  }

  function parseFirefoxExport(source) {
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
          if (title && url) parsed.push({ title, url, folder: currentLink.folder });
          currentLink = null;
        }
        continue;
      }
      if (folderText !== null) {
        if (closing && name === "h3") {
          pendingFolder = decodeHtml(folderText).trim();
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
      }
    }
    return parsed;
  }

  nav.addEventListener("click", event => {
    const button = event.target.closest("button[data-category]");
    if (!button) return;
    selectedCategory = button.dataset.category;
    render();
  });

  search.addEventListener("input", () => {
    query = search.value.trim().toLowerCase();
    renderGrid();
  });

  grid.addEventListener("click", event => {
    const toggle = event.target.closest("button[data-subfolder-toggle]");
    if (toggle) {
      const folderPath = toggle.dataset.subfolderToggle;
      const collapsed = toggle.closest(".subfolder-group").classList.toggle("is-collapsed");
      toggle.setAttribute("aria-expanded", String(!collapsed));
      if (collapsed) collapsedFolders.add(folderPath);
      else collapsedFolders.delete(folderPath);
      return;
    }
    const button = event.target.closest("button[data-bookmark-key]");
    if (!button) return;
    const key = button.dataset.bookmarkKey;
    favorites = favorites.includes(key) ? favorites.filter(item => item !== key) : [...favorites, key];
    localStorage.setItem(favoritesKey, JSON.stringify(favorites));
    render();
    showNotice(favorites.includes(key) ? "Added to Frequent" : "Removed from Frequent");
  });

  fileInput.addEventListener("change", async () => {
    const file = fileInput.files?.[0];
    if (!file) return;
    try {
      const parsed = canonicalizeBookmarks(parseFirefoxExport(await file.text()));
      if (!parsed.length) throw new Error("No bookmarks in categorized folders were found in that file.");
      localStorage.setItem(storageKey, JSON.stringify(parsed));
      bookmarks = parsed;
      favorites = favorites.filter(key => parsed.some(item => keyFor(item) === key));
      localStorage.setItem(favoritesKey, JSON.stringify(favorites));
      selectedCategory = "All";
      search.value = "";
      query = "";
      render();
      showNotice(`Imported ${parsed.length} bookmarks`);
    } catch (error) {
      console.error("Bookmark import failed.", error);
      showNotice(error.message || "Could not import that bookmark file.");
    } finally {
      fileInput.value = "";
    }
  });

  resetButton.addEventListener("click", () => {
    localStorage.removeItem(storageKey);
    localStorage.removeItem(favoritesKey);
    bookmarks = initialBookmarks.slice();
    favorites = [];
    selectedCategory = "All";
    search.value = "";
    query = "";
    render();
    showNotice("Restored the original Firefox export");
  });

  document.addEventListener("keydown", event => {
    if (event.key === "/" && !event.ctrlKey && !event.metaKey && !["INPUT", "TEXTAREA"].includes(document.activeElement.tagName)) {
      event.preventDefault();
      search.focus();
    } else if (event.key === "Escape" && document.activeElement === search) {
      search.value = "";
      query = "";
      renderGrid();
      search.blur();
    }
  });

  render();
})();
