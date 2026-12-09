// Japanese / English switching.
// Text: <el data-i18n="key">  /  attributes: <el data-i18n-attr="aria-label:key">
const translations = {
    ja: {
        doc_title_home: "satoj Photography | スポーツ写真家",
        doc_title_portfolio: "作品 | satoj Photography",
        nav_portfolio: "作品",
        nav_profile: "プロフィール",
        nav_contact: "撮影のご依頼",
        switch_lang: "EN",
        switch_lang_label: "Switch to English",
        hero_alt: "リバウンドを競り合うバスケットボール選手",
        main_title_1: "競技の",
        main_title_2: "決定的瞬間を、",
        main_title_3: "一枚に。",
        main_description:
            "水泳、ラグビー、ボート、トライアスロン。競技の現場で撮影を続けて十年余り。水しぶき、ぶつかり合う瞬間、ゴール直後の表情を、一枚の写真として残しています。",
        alt_swimming: "バタフライで泳ぐ選手",
        alt_rugby: "タックルで倒れ込むラグビー選手たち",
        alt_rowing: "ゴールに向かうボートのクルー",
        sport_text_swimming: "競泳と飛込。水面がもっとも騒がしくなる一瞬を待つ。",
        sport_text_rugby: "ぶつかり合いの音が聞こえる距離で。スタンドの歓声も、同じ試合の一部として撮る。",
        sport_text_rowing: "日本ローイング協会の広報スタッフとして、水上の一瞬を伝えている。",
        sports_count: "作品{n}点",
        view_sport: "{cat}の作品を見る",
        others_title: "ほかの競技",
        career_y1: "二〇一四年",
        career_y2: "二〇一七年",
        career_y3: "二〇一八〜二一年",
        career_y4: "二〇二〇年",
        career_y5: "二〇二六年",
        view_works: "作品をすべて見る",
        profile_title: "略歴",
        career_1: "JCII主催 水谷塾 入塾",
        career_2: "同塾 卒業",
        career_3: "JPS展 入選",
        career_4: "JPS展 優秀賞",
        career_5: "AIPS（国際スポーツプレス協会）会員",
        career_6: "一般社団法人 日本スポーツ写真協会 会員",
        career_7: "日本ローイング協会 広報委員スタッフ",
        career_now: "現在",
        contact_title: "撮影のご依頼",
        contact_text: "大会・試合の撮影、チームや選手の広報写真、作品の使用に関するご相談は、メールにてお気軽にご連絡ください。",
        portfolio_heading: "作品",
        filter_label: "競技で絞り込む",
        cat_all: "すべて",
        cat_swimming: "水泳",
        cat_rugby: "ラグビー",
        cat_rowing: "ボート",
        cat_triathlon: "トライアスロン",
        cat_hockey: "ホッケー",
        cat_skate: "スピードスケート",
        cat_basketball: "バスケットボール",
        cat_other: "その他",
        photo_alt: "{cat}の写真 {n}",
        lb_label: "写真の拡大表示",
        lb_close: "閉じる",
        lb_prev: "前の写真",
        lb_next: "次の写真",
    },
    en: {
        doc_title_home: "satoj Photography | Sports Photographer",
        doc_title_portfolio: "Work | satoj Photography",
        nav_portfolio: "Work",
        nav_profile: "Profile",
        nav_contact: "Commissions",
        switch_lang: "JP",
        switch_lang_label: "日本語に切り替え",
        hero_alt: "Basketball players contesting a rebound",
        main_title_1: "Every sport's",
        main_title_2: "decisive moment,",
        main_title_3: "in one frame.",
        main_description:
            "Swimming, rugby, rowing, triathlon. For more than ten years I have photographed sport from the field of play: spray off the water, the moment of impact, the face just after the finish line, each held in a single photograph.",
        alt_swimming: "A swimmer swimming butterfly",
        alt_rugby: "Rugby players going down in a tackle",
        alt_rowing: "A rowing crew heading for the finish",
        sport_text_swimming: "Racing and diving. Waiting for the moment the water is at its loudest.",
        sport_text_rugby: "Close enough to hear the hits. The roar from the stands is part of the same match.",
        sport_text_rowing: "As public relations staff for the Japan Rowing Association, I photograph the sport on the water.",
        sports_count: "{n} photos",
        view_sport: "See {cat} work",
        others_title: "Other sports",
        career_y1: "2014",
        career_y2: "2017",
        career_y3: "2018–2021",
        career_y4: "2020",
        career_y5: "2026",
        view_works: "View all work",
        profile_title: "Profile",
        career_1: "Enrolled in Mizutani School, hosted by JCII",
        career_2: "Graduated from Mizutani School",
        career_3: "Selected for the JPS Exhibition",
        career_4: "JPS Exhibition Excellence Award",
        career_5: "Member, AIPS (International Sports Press Association)",
        career_6: "Member, Japan Sports Photography Association",
        career_7: "Public Relations Staff, Japan Rowing Association",
        career_now: "Present",
        contact_title: "Commissions",
        contact_text: "For event and match coverage, team or athlete publicity photos, or inquiries about using my photographs, please get in touch by email.",
        portfolio_heading: "Work",
        filter_label: "Filter by sport",
        cat_all: "All",
        cat_swimming: "Swimming",
        cat_rugby: "Rugby",
        cat_rowing: "Rowing",
        cat_triathlon: "Triathlon",
        cat_hockey: "Hockey",
        cat_skate: "Speed Skating",
        cat_basketball: "Basketball",
        cat_other: "Other",
        photo_alt: "{cat} photograph {n}",
        lb_label: "Photo viewer",
        lb_close: "Close",
        lb_prev: "Previous photo",
        lb_next: "Next photo",
    },
};

const I18N_KEY = "satoj-lang";

function detectLang() {
    try {
        const saved = localStorage.getItem(I18N_KEY);
        if (saved && translations[saved]) return saved;
    } catch (e) {
        /* storage unavailable */
    }
    const nav = (navigator.language || "ja").toLowerCase();
    return nav.startsWith("ja") ? "ja" : "en";
}

let currentLang = detectLang();

// t("photo_alt", { cat: "...", n: 1 })
function t(key, vars) {
    let s = (translations[currentLang] && translations[currentLang][key]) || translations.ja[key] || key;
    if (vars) for (const k in vars) s = s.replace("{" + k + "}", vars[k]);
    return s;
}

function applyTranslations() {
    document.documentElement.lang = currentLang;
    document.querySelectorAll("[data-i18n]").forEach((el) => {
        el.textContent = t(el.dataset.i18n);
    });
    document.querySelectorAll("[data-i18n-attr]").forEach((el) => {
        el.dataset.i18nAttr.split(";").forEach((pair) => {
            const [attr, key] = pair.split(":").map((s) => s.trim());
            if (attr && key) el.setAttribute(attr, t(key));
        });
    });
    const titleKey = document.body.dataset.titleKey;
    if (titleKey) document.title = t(titleKey);
    document.dispatchEvent(new CustomEvent("langchange", { detail: currentLang }));
}

function setLang(lang) {
    currentLang = lang;
    try {
        localStorage.setItem(I18N_KEY, lang);
    } catch (e) {
        /* storage unavailable */
    }
    applyTranslations();
}

document.addEventListener("DOMContentLoaded", () => {
    const toggle = document.getElementById("languageToggle");
    if (toggle) {
        toggle.addEventListener("click", () => setLang(currentLang === "ja" ? "en" : "ja"));
    }
    applyTranslations();
});
