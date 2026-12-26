// Run after both minified Hugo builds. All checks run offline.
import assert from "node:assert/strict";
import { existsSync, readFileSync } from "node:fs";
import { join } from "node:path";
import { createRequire } from "node:module";
import { createSearch } from "../assets/js/search-rank.js";

const Fuse = createRequire(import.meta.url)("../themes/hugo-WonderMod/assets/js/fuse.basic.min.js");
const [primary = "public", mirror = "public-mirror"] = process.argv.slice(2);
const supportSource = readFileSync(new URL("../content/support/index.md", import.meta.url), "utf8");
const projects = [
    ["Site Behavior Lab", "site-behavior-lab"],
    ["Trace", "trace"],
    ["Metadata Remover", "metadata-remover"],
    ["QRWarden", "qrwarden"],
    ["Brave Nightly Change Tracker", "brave-nightly-change-tracker"]
];
const papers = [
    ["ciscom-2025", "10.1007/978-981-95-7292-2_14"],
    ["icca-2025", "10.1109/ICCA66035.2025.11430991"],
    ["edgecom-2025", "10.1109/EdgeCom66327.2025.00028"]
];
const products = [
    "browsers/brave", "browsers/brave-origin", "vpn/bravevpn", "search-engines/brave-search",
    "payments/bravewallet", "video-conferencing/bravetalk", "translator/brave-translate", "ai/braveleo"
];

const discovery = [
    ["about/", ["talks", "null Talks", "BSM", "secureblue talk", "X Chat", "Elon Musk", "null NEU founder"]],
    ["about/", ["Sooraj Sathyanarayanan", "Sooraj Brave", "ProfIncognito.me", "iAnonymous3000",
        "NEU Blockchain", "Web3Privacy Now", "Matic review", "Cloaked", "press coverage"]],
    ["projects/", ["PrivacyPack", "GrapheneOS guide", "Kagi", "dep-scan"]],
    ["projects/metadata-remover/", ["OSINTech", "Indicator"]],
    ["investigations/hush-line/", ["Hush Line code review"]],
    ["research/", ["papers"]],
    ["projects/zcash-brave-wallet-tracker/", ["Zcash tracker"]],
    ["investigations/hush-line/", ["Hush Line capstone"]],
    ["investigations/iphone-shutdown-logs/", ["iPhone shutdown logs", "The iPhone logs a forensic tool missed"]],
    ["chess/", ["chess", "Northeastern Chess", "Northeastern Chess Club", "NEU Chess", "Boylston",
        "Boylston Chess", "Sooraj chess", "Chess tournament", "Sooraj Sathyanarayanan chess", "competitive chess"]],
    ["blog/security/cyber-security-chess-strategy/", ["chess and security", "security chess",
        "chess and cybersecurity", "cybersecurity chess"]],
    ["projects/simplex-verification/", ["SimpleX v6.3.1", "SimpleX verification", "SimpleX server verification",
        "SimpleX verifier", "SimpleX 6.3.1", "SimpleX server v6.3.1"]],
    // Shorter queries must not match words inside an exact-only phrase.
    ["projects/husky-safety-initiative/", ["Northeastern"]],
    ["tools/messaging/simplex-chat/", ["SimpleX"]]
];

function checkPortfolio(read, prefix) {
    const home = read("index.html");
    const links = text => Array.from(text.matchAll(/<a [^>]*?\bhref=["']?([^"'\s>]+)/g), m => m[1]);
    const primary = home.match(/<ul id=["']?primary-links["']?>[\s\S]*?<\/ul>/)[0];
    assert.deepEqual(links(primary), ["investigations", "projects", "research", "blog", "tools", "chess",
        "about", "search"].map(slug => prefix + slug + "/"));
    assert.ok(!home.includes("images/records.svg"));
    const profile = home.match(/<nav class=["']?intro-nav\b[\s\S]*?<\/nav>/)[0];
    assert.deepEqual(links(profile), [prefix + "about/", "https://github.com/iAnonymous3000",
        prefix + "research/#publications"]);
    const work = home.match(/<section class=["']?work\b[\s\S]*?<\/section>/)[0];
    assert.deepEqual(links(work), ["investigations/cdc-privacy-notice/", "projects/metadata-remover/",
        "projects/simplex-verification/", "investigations/", "projects/"].map(path => prefix + path));
    for (const file of ["blog/index.html", "about/index.html"]) {
        const main = read(file).match(/<main\b[\s\S]*?<\/main>/)[0];
        assert.ok(links(main).includes(prefix + "chess/"), file);
    }
    assert.ok(read("llms.txt").includes("(https://profincognito.me/chess/)"));
    const chess = read("chess/index.html");
    assert.equal(chess.split("Strategic Advisor").length - 1, 1);
    for (const path of ["files/event/916/standings", "files/event/916/wallchart", "events/916/"]) {
        const index = chess.indexOf("https://boylstonchess.org/" + path);
        assert.ok(index >= 0 && index < chess.indexOf("chess-photo"), path);
    }
    const photos = chess.match(/<img [^>]*\/images\/chess\/[^>]*>/g);
    assert.equal(photos.length, 2);
    for (const img of photos) {
        assert.ok(img.includes(prefix + "images/chess/"));
        assert.match(img, /srcset="[^"]+\.webp 400w, [^"]+\.webp 800w"/);
        assert.match(img, /\bwidth=["']?400["']? height=["']?\d+/);
    }
    const archive = read("chess/lichess-foss-revolution/index.html");
    assert.ok(archive.includes("November 2024") && archive.includes("December 25, 2026"));
    assert.ok(archive.includes("https://lichess.org/features") && archive.includes("https://lichess.org/privacy"));
    const feed = read("chess/index.xml");
    for (const name of ["chess-movies-shows", "lichess-foss-revolution"]) {
        assert.ok(feed.includes(prefix + "chess/" + name + "/</link>"));
        assert.ok(!read("index.xml").includes(prefix + "chess/" + name + "/</link>"));
    }
}

// Match the identity and the author order across the formats a reader can retrieve.
function checkMetadata(read, prefix) {
    const graph = path => {
        const match = read(path + "index.html").match(/<script type=["']?application\/ld\+json["']?>(.*?)<\/script>/s);
        assert.ok(match, path);
        return JSON.parse(match[1])["@graph"];
    };
    const person = graph("").find(entry => entry["@type"] === "Person");
    const profile = graph("about/").find(entry => entry["@type"] === "ProfilePage");
    const directory = read("llms.txt");
    assert.ok(person && person["@id"] && person.name);
    assert.deepEqual(profile.mainEntity, person);
    assert.ok(directory.startsWith("# " + person.name + "\n"));
    assert.ok(directory.includes("(" + person.url + ")"));
    assert.ok(read("index.html").includes(prefix + "llms.txt"));
    const hush = graph("investigations/hush-line/").find(entry => entry["@type"] === "Article");
    assert.match(hush.description, /Science & Design/);
    assert.match(read("investigations/index.html"), /<a [^>]*entry-title-link[^>]*>[^<\s]/);
    for (const [slug, doi] of papers) {
        const path = "research/" + slug + "/";
        const paper = graph(path).find(entry => entry.mainEntity).mainEntity;
        const authors = paper.author.map(author => author.name);
        const citation = [...read(path + "index.html")
            .matchAll(/<meta name=["']?citation_author["']? content="([^"]+)"/g)].map(m => m[1]);
        assert.equal(paper.identifier, doi);
        assert.equal(paper.author.find(a => a["@id"] === person["@id"])?.name, person.name);
        assert.deepEqual(citation, authors, path);
        assert.ok(directory.includes(authors.join(", ")));
        assert.ok(directory.includes("(https://doi.org/" + doi + ")"));
        for (const feed of ["index.xml", "research/index.xml"]) {
            const entry = read(feed).match(/<item>[\s\S]*?<\/item>/g).find(item => item.includes(path + "</link>"));
            assert.ok(entry, path + " in " + feed);
            assert.deepEqual([...entry.matchAll(/<dc:creator>(.*?)<\/dc:creator>/g)].map(m => m[1]), authors);
        }
    }
    for (const slug of ["simplex-verification", "brave-nightly-change-tracker"]) {
        const doc = graph("projects/" + slug + "/").find(node => node["@type"] === "WebPage");
        assert.notEqual(doc.mainEntity?.["@type"], "SoftwareSourceCode", slug);
    }
}

// A reader may see either the summary or the full body. Test them separately.
function checkDisclosures(read, prefix, rows, search) {
    const tools = read("tools/index.html");
    const feedItems = read("tools/index.xml").match(/<item>[\s\S]*?<\/item>/g);
    const disclosures = new Map(products.map(path => [path, "I work at Brave."]));
    const own = "I build this tool and work at Brave.";
    disclosures.set("security-checks/site-behavior-lab", own);
    const once = (text, note, where) => {
        assert.ok(text?.includes(note), where);
        assert.equal(text.split("work at Brave.").length - 1, 1, where);
    };
    const card = (page, url) => {
        const matches = page.match(/<article\b[^>]*\bdata-tool-card\b[\s\S]*?<\/article>/g)
            .filter(item => item.includes(url));
        assert.equal(matches.length, 1, url);
        return matches[0];
    };
    for (const [path, note] of disclosures) {
        const url = prefix + "tools/" + path + "/";
        const row = rows.find(item => item.permalink === url);
        const query = path === "security-checks/site-behavior-lab" ? "Inspect website requests" : row.title;
        const result = search(query)[0];
        assert.equal(result.permalink, url, query);
        assert.equal(result.affiliation, note, url);
        once(result.affiliation + result.summary, note, "Search " + url);

        const item = feedItems.find(entry => entry.includes(url + "</link>"));
        assert.ok(item, url);
        once(item.match(/<description>([\s\S]*?)<\/description>/)?.[1], note, "Summary " + url);
        once(item.match(/<content:encoded>([\s\S]*?)<\/content:encoded>/)?.[1], note, "Full RSS " + url);

        const category = read("tools/" + path.split("/")[0] + "/index.html");
        once(card(tools, url), note, "Directory " + url);
        once(card(category, url), note, "Category " + url);
        once(read("tools/" + path + "/index.html"), note, "Detail " + url);
    }
    // The same title also has a project page. Its existing prose supplies the full-text disclosure.
    assert.equal(search("Site Behavior Lab")[0].affiliation, own);
    const profile = read("projects/index.xml").match(/<item>[\s\S]*?<\/item>/g)
        .find(item => item.includes("/projects/site-behavior-lab/</link>"));
    once(profile.match(/<content:encoded>([\s\S]*?)<\/content:encoded>/)?.[1], "I work at Brave.", "Lab profile");

    const mainFeed = read("index.xml").match(/<item>[\s\S]*?<\/item>/g);
    for (const path of [
        "investigations/edge-secure-network", "investigations/cdc-privacy-notice",
        "blog/privacy/the-truth-about-vpns", "blog/security/brave-safe-browsing",
        "blog/security/browser-engine-security-comparison", "blog/security/secureblue",
        "projects/bookmark-pilot", "projects/brave-nightly-change-tracker", "projects/zcash-brave-wallet-tracker",
        "projects/into-the-cyberverse", "projects/web3"
    ]) {
        const url = prefix + path + "/";
        const row = rows.find(item => item.permalink === url);
        const entry = mainFeed.find(item => item.includes(url + "</link>"));
        const summary = entry.match(/<description>([\s\S]*?)<\/description>/)[1];
        const body = entry.match(/<content:encoded>([\s\S]*?)<\/content:encoded>/)[1];
        assert.ok(row.affiliation.includes("work at Brave") && summary.includes(row.affiliation), url);
        if (path.endsWith("/edge-secure-network")) {
            assert.equal(row.affiliation, "I work at Brave, which sells a competing VPN.");
        }
        for (const excerpt of [row.affiliation + row.summary, summary, body]) {
            assert.equal(excerpt.split("work at Brave").length - 1, 1, url);
        }
    }

    const withoutNotes = createSearch(rows.map(({ affiliation, ...rest }) => rest), Fuse);
    for (const query of ["Brave", "work at Brave", "I build this tool", "competing VPN", "Edge VPN"]) {
        const links = results => results.map(item => item.permalink);
        assert.deepEqual(links(search(query)), links(withoutNotes(query)), "Disclosure affected ranking for " + query);
    }
}

function checkToolLinks(read) {
    // Voice commands should work with the visible label on both card layouts.
    for (const path of ["tools/index.html", "tools/browsers/index.html"]) {
        const cards = read(path).match(/<article\b[^>]*\bdata-tool-card\b[\s\S]*?<\/article>/g);
        const visits = cards.filter(card => card.includes("tool-card-visit"));
        assert.ok(visits.length, path);
        for (const card of visits) {
            const title = card.match(/<h[23] [^>]*><a [^>]*>(.*?)<\/a>/)[1];
            const link = card.match(/<a [^>]*\btool-card-visit\b[^>]*>(.*?)<\/a>/);
            assert.equal(link[1], "Visit site", title);
            assert.ok(link[0].includes('aria-label="Visit site for ' + title + '"'), title);
        }
    }

    // Cloudflare needs both markers in the minified page to leave this mailto usable without JS.
    const router = read("tools/routers/turris-omnia-ng/index.html");
    assert.match(router, /<!--email_off--><a href=["']?mailto:tech\.support@turris\.cz["']?>tech\.support@turris\.cz<\/a><!--\/email_off-->/);
}

// Hugo can pick different display names when multiple tag spellings share a URL.
function tagLabels(directory) {
    const html = readFileSync(join(directory, "tags/index.html"), "utf8");
    const list = html.match(/<ul class=["']?terms-tags["']?>[\s\S]*?<\/ul>/)[0];
    return Array.from(list.matchAll(/<a [^>]+>(.*?)\s*<sup>/g), match => match[1]);
}
const tags = tagLabels(primary);
assert.ok(tags.length > 0);
assert.deepEqual(tagLabels(mirror), tags, "Tag labels differ between primary and mirror");

for (const [directory, prefix] of [[primary, "/"], [mirror, "/Pr0f3ss0r-1nc0gn1t0/"]]) {
    const read = file => readFileSync(join(directory, file), "utf8");
    const rows = JSON.parse(read("index.json"));
    const hush = rows.find(row => row.permalink === prefix + "investigations/hush-line/");
    assert.match(hush.summary, /Science & Design/);
    assert.match(hush.content, /Science & Design/);
    for (const row of rows) {
        assert.doesNotMatch(row.summary, /&(?:amp|quot|apos|#34|#39);/, row.permalink);
    }
    assert.deepEqual(readFileSync(join(directory, "favicon.ico")),
        readFileSync(join(directory, "images/favicon/favicon.ico")));
    const search = createSearch(rows, Fuse);
    const first = query => search(query)[0]?.permalink;
    for (const [title, slug] of projects) {
        assert.equal(first(title), prefix + "projects/" + slug + "/", title);
        assert.equal(search(title).filter(item => item.title === title).length, 1);
    }
    for (const item of rows.filter(row => ["software", "contribution"].includes(row.record))) {
        const page = read(item.permalink.slice(prefix.length) + "index.html");
        assert.ok(page.includes("Profile written <time"), item.title);
    }
    for (const [slug, doi] of papers) {
        const path = prefix + "research/" + slug + "/";
        const row = rows.find(item => item.permalink === path);
        assert.equal(row.doi, doi);
        assert.equal(first(row.title), path);
        assert.equal(first(doi), path);
        assert.equal(first("https://doi.org/" + doi.toLowerCase()), path);
        assert.equal(first("DOI: " + doi), path);
        assert.ok(read("research/" + slug + "/index.html").includes("https://doi.org/" + doi));
    }
    assert.equal(first("10.9999/no-record"), undefined);
    assert.equal(first("   "), undefined);
    assert.equal(first("QRWadern"), prefix + "projects/qrwarden/");
    assert.equal(first("MVT"), prefix + "investigations/iphone-shutdown-logs/");
    assert.equal(first("null NEU"), prefix + "about/");
    assert.equal(first("Lasell"), prefix + "about/");
    for (const row of rows) assert.ok(row.permalink.startsWith(prefix), row.title);
    for (const [target, queries] of discovery) {
        for (const query of queries) assert.equal(first(query), prefix + target, query);
    }
    checkPortfolio(read, prefix);
    checkToolLinks(read);
    checkDisclosures(read, prefix, rows, search);
    checkMetadata(read, prefix);

    if (/^showCryptoSupport: false$/m.test(supportSource)) {
        const donationImages = [...supportSource.matchAll(/images\/content\/support-[\w-]+\.png/g)];
        const destinations = [...supportSource.matchAll(/\x60{3}(?:zcash|monero)\r?\n(\w+)/g)];
        assert.equal(donationImages.length, 2, "Verify the paused donation assets");
        assert.equal(destinations.length, 2, "Verify the paused donation options");
        const rendered = [read("support/index.html"), read("index.json"), read("index.xml")].join("\n");
        for (const [file] of donationImages) {
            assert.ok(!existsSync(join(directory, file)), "A paused donation image was published");
            assert.ok(!rendered.includes(file), "A paused donation image is still referenced");
        }
        for (const [, address] of destinations) {
            assert.ok(!rendered.includes(address), "A paused donation destination was published");
        }
        assert.ok(read("support/index.html").includes("github.com/sponsors/"));
        assert.ok(!read("support/index.html").includes("/content/support/index.md"));
        assert.ok(read("contact/index.html").includes("hushline.app/"));
    }

    const homepage = read("index.html");
    assert.ok(homepage.includes(prefix + "index.xml"));
    assert.match(homepage, /href=["']?#main-content/);
    assert.ok(homepage.includes("mvt-project/mvt/pull/834"));
    for (const page of ["", "contact/", "privacy/", "search/", "research/", "projects/", "tools/"]) {
        const text = read(page + "index.html");
        const brand = text.match(/<a class=["']?brand\b[^>]*>([\s\S]*?)<\/a>/);
        assert.ok(brand, page + " home link");
        assert.equal(brand[1].replace(/<img\b[^>]*>/, "").trim(), "Professor Incognito", page);
        assert.equal((text.match(/<h1\b/g) ?? []).length, 1, page);
        assert.match(text, /aria-controls=["']?primary-links/);
        assert.doesNotMatch(text, /<script(?![^>]*\b(?:src=|type=["']?application\/ld\+json))[^>]*>/i);
    }
    const tools = read("tools/index.html");
    assert.ok(tools.includes(prefix + "projects/"));
    assert.equal((tools.match(/<p class=["']?affiliation["']?>I work at Brave\.<\/p>/g) ?? []).length, products.length);
    const feed = read("index.xml");
    const links = Array.from(feed.matchAll(/<item><title>.*?<\/title><link>([^<]+)<\/link>/gs), m => m[1]);
    assert.ok(links.length > 0);
    assert.ok(links.every(url => /\/(blog|research|investigations|projects)\//.test(new URL(url).pathname)));
    assert.ok(read("tools/index.xml").includes("/tools/"));
    const dates = Array.from(feed.matchAll(/<pubDate>(.*?)<\/pubDate>/g), m => Date.parse(m[1]));
    assert.ok(dates.length > 0 && dates.every((d, i) => i === 0 || dates[i - 1] >= d));
    console.log(directory + " passed. " + rows.length + " search records, " + links.length + " feed entries.");
}
