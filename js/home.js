// Home page: photo counts and links on the sport spreads, and the "other sports" list.
document.addEventListener("DOMContentLoaded", () => {
    if (!window.PHOTOS) return;

    const covers = new Map();
    const counts = {};
    window.PHOTOS.forEach((p) => {
        if (!covers.has(p.category)) covers.set(p.category, p);
        counts[p.category] = (counts[p.category] || 0) + 1;
    });

    // 6 -> 六, 12 -> 十二, 36 -> 三十六 (Japanese captions use kanji numerals to suit vertical type).
    const DIGITS = "〇一二三四五六七八九";
    const kanji = (n) => {
        if (n < 10) return DIGITS[n];
        const tens = Math.floor(n / 10);
        return (tens > 1 ? DIGITS[tens] : "") + "十" + (n % 10 ? DIGITS[n % 10] : "");
    };
    const countText = (cat) => t("sports_count", { n: currentLang === "ja" ? kanji(counts[cat]) : counts[cat] });

    const spreads = Array.from(document.querySelectorAll(".sport[data-cat]"));
    const featured = new Set(spreads.map((s) => s.dataset.cat));

    // Other sports: first photo of each category is its cover.
    const list = document.getElementById("otherSports");
    const others = [];
    covers.forEach((p, cat) => {
        if (featured.has(cat)) return;
        const li = document.createElement("li");
        const a = document.createElement("a");
        a.href = "portfolio.html#" + cat;
        const img = document.createElement("img");
        img.src = `photos/thumb/${p.id}.webp`;
        img.alt = "";
        img.loading = "lazy";
        img.decoding = "async";
        const name = document.createElement("span");
        name.className = "name";
        const label = document.createElement("span");
        label.dataset.i18n = "cat_" + cat;
        label.textContent = t("cat_" + cat);
        const count = document.createElement("span");
        count.className = "count";
        name.append(label, count);
        a.append(img, name);
        li.appendChild(a);
        list.appendChild(li);
        others.push([count, cat]);
    });

    const label = () => {
        spreads.forEach((s) => {
            const cat = s.dataset.cat;
            s.querySelector(".js-count").textContent = `${t("cat_" + cat)}　${countText(cat)}`;
            s.querySelector(".js-view").textContent = t("view_sport", { cat: t("cat_" + cat) });
        });
        others.forEach(([el, cat]) => (el.textContent = countText(cat)));
    };
    document.addEventListener("langchange", label);
    label();
});
