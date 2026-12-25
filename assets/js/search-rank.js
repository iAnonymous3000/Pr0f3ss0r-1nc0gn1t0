// Keep exact identifiers outside Fuse's length, score and result limits.
function normalize(text) {
    return text.normalize("NFKC").toLowerCase()
        .replace(/[‐‑‒–—−]/g, "-").replace(/\s+/g, " ").trim();
}

export function createSearch(rows, FuseSearch, options = {}) {
    const entries = rows.map(item => ({
        item,
        title: normalize(item.title),
        doi: normalize(item.doi),
        terms: item.terms.map(normalize),
        // Whole phrases only. A name in an alias must not divert shorter queries.
        exactTerms: (item.exactTerms ?? []).map(normalize),
    }));
    const fuse = new FuseSearch(rows, {
        threshold: options.threshold ?? 0.3,
        minMatchCharLength: options.minmatchcharlength ?? 3,
        ignoreLocation: true,
        keys: options.keys ?? ["title", "terms", "summary", "content"],
    });

    return (text) => {
        const query = normalize(text);
        if (!query) return [];
        const id = query.replace(/^(?:doi:\s*|https?:\/\/(?:dx\.)?doi\.org\/)/, "");
        if (id !== query || /^10\.\d{4,9}\//.test(id)) {
            if (!id) return [];
            return entries.filter(entry => entry.doi && entry.doi.startsWith(id))
                .map(entry => entry.item);
        }

        const ranked = [];
        for (const { item, title, terms, exactTerms } of entries) {
            let rank;
            if (title === query) rank = item.record ? 0 : 1;
            else if (terms.includes(query) || exactTerms.includes(query)) rank = 2;
            else if (title.startsWith(query)) rank = 3;
            else if (title.includes(query) || terms.some(term => term.includes(query))) rank = 4;
            else continue;
            ranked.push({ item, rank });
        }
        ranked.sort((a, b) => a.rank - b.rank || a.item.title.localeCompare(b.item.title));
        const matches = new Map();
        for (const { item } of ranked) {
            const key = normalize(item.title);
            if (!matches.has(key)) matches.set(key, item);
        }
        // An exact title or alias already identifies a destination. Typo tolerance
        // is for discovery, especially when no title matched verbatim.
        const exact = ranked.length > 0 && ranked[0].rank <= 2;
        if (!exact && query.length >= 3 && query.length <= 128) {
            for (const { item } of fuse.search(query, { limit: options.limit ?? 10 })) {
                const key = normalize(item.title);
                if (!matches.has(key)) matches.set(key, item);
            }
        }
        return Array.from(matches.values()).slice(0, options.limit ?? 10);
    };
}
