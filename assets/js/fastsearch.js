import * as params from "@params";
import { createSearch } from "./search-rank.js";

const box = document.getElementById("searchbox");
const input = document.getElementById("searchInput");
const list = document.getElementById("searchResults");
const status = document.getElementById("searchStatus");
let search;

function display() {
    if (!search) return;
    const query = input.value.trim();
    const results = search(query);
    const fragment = document.createDocumentFragment();
    for (const item of results) {
        const row = document.createElement("li");
        const link = document.createElement("a");
        link.href = item.permalink;
        const section = document.createElement("span");
        section.className = "eyebrow";
        section.textContent = item.section;
        const title = document.createElement("strong");
        title.textContent = item.title;
        const description = document.createElement("span");
        description.className = "search-summary";
        description.textContent = item.doi || item.summary;
        link.append(section, title);
        if (item.affiliation) {
            const affiliation = document.createElement("span");
            affiliation.className = "affiliation";
            affiliation.textContent = item.affiliation;
            link.append(affiliation);
        }
        link.append(description);
        row.append(link);
        fragment.append(row);
    }
    list.replaceChildren(fragment);
    if (!query) status.textContent = "";
    else if (!results.length) status.textContent = "No matches. Try a shorter title or check the DOI.";
    else status.textContent = "Showing " + results.length + (results.length === 1 ? " result." : " results.");
}

async function load() {
    status.textContent = "Loading the search index…";
    try {
        const response = await fetch(box.dataset.index);
        if (!response.ok) throw new Error("Index unavailable");
        search = createSearch(await response.json(), Fuse, params.fuseOpts);
        display();  // Also apply anything typed while the index was loading.
    } catch {
        status.textContent = "The search index could not load. Reload this page or use the navigation links.";
    }
}

function navigate(event) {
    if (event.isComposing || event.altKey || event.metaKey || event.ctrlKey) return;
    if (event.key === "Escape") {
        event.preventDefault();
        input.value = "";
        display();
        input.focus();
        return;
    }
    const results = Array.from(list.querySelectorAll("a"));
    if (!results.length) return;
    const index = results.indexOf(event.target);
    if (event.key === "ArrowDown" || event.key === "ArrowUp") {
        event.preventDefault();
        const next = index + (event.key === "ArrowDown" ? 1 : -1);
        if (next === -2) results.at(-1).focus();
        else (results[next] ?? input).focus();
    } else if (event.key === "Enter" && event.target === input) {
        event.preventDefault();
        results[0].click();
    }
}

if (box && list && input && status) {
    input.addEventListener("input", display);
    box.addEventListener("keydown", navigate);
    load();
}
