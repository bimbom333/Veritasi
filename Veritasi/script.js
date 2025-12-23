//------------------------------------------------------
// LANGUAGE PACK (ENG + GEO)
//------------------------------------------------------
const LANG = {
    en: {
        filters: "Filters",
        all: "All News",
        politics: "Politics",
        economy: "Economy",
        social: "Social",
        tech: "Tech",
        search: "Search news...",
        todaysTopic: "Today's Topic",
        trendingTags: "Trending Tags",
        trendingCategories: "Trending Categories",
        landingTitle: "Veritasi",
        landingSubtitle: "Neutral. Filtered. Clear News.",
        darkMode: "Toggle Dark Mode",
        aiAnalyzed: "AI analyzed",
        factChecked: "Fact-checked",
        agree: "Agree",
        stronglyAgree: "Strongly Agree",
        disagree: "Disagree",
        stronglyDisagree: "Strongly Disagree"
    },
    ka: {
        filters: "ფილტრები",
        all: "ყველა სიახლე",
        politics: "პოლიტიკა",
        economy: "ეკონომიკა",
        social: "სოციალური",
        tech: "ტექნოლოგიები",
        search: "სიახლეების ძიება...",
        todaysTopic: "დღის თემა",
        trendingTags: "ტრენდული ტეგები",
        trendingCategories: "ტრენდული კატეგორიები",
        landingTitle: "ვერიტასი",
        landingSubtitle: "ნეიტრალური. გაფილტრული. მკაფიო ინფორმაცია.",
        darkMode: "ბნელ რეჟიმზე გადართვა",
        aiAnalyzed: "ხელოვნური ინტელექტის ანალიზი",
        factChecked: "ფაქტები შემოწმებულია",
        agree: "ვეთანხმები",
        stronglyAgree: "სრულად ვეთანხმები",
        disagree: "არ ვეთანხმები",
        stronglyDisagree: "კატეგორიულად არ ვეთანხმები"
    }
};

let currentLang = "en";

//------------------------------------------------------
// APPLY LANGUAGE (UI TEXTS ONLY)
//------------------------------------------------------
function applyLanguage(lang) {
    currentLang = lang;
    try {
        localStorage.setItem("veritasi_lang", lang);
    } catch (e) {}

    const dict = LANG[lang];

    // Left sidebar title & buttons
    const sideTitle = document.querySelector(".side-title");
    if (sideTitle) sideTitle.textContent = dict.filters;

    const btnAll = document.querySelector('.filter-btn[data-category="all"]');
    const btnPol = document.querySelector('.filter-btn[data-category="politics"]');
    const btnEco = document.querySelector('.filter-btn[data-category="economy"]');
    const btnSoc = document.querySelector('.filter-btn[data-category="social"]');
    const btnTech = document.querySelector('.filter-btn[data-category="tech"]');

    if (btnAll) btnAll.textContent = dict.all;
    if (btnPol) btnPol.textContent = dict.politics;
    if (btnEco) btnEco.textContent = dict.economy;
    if (btnSoc) btnSoc.textContent = dict.social;
    if (btnTech) btnTech.textContent = dict.tech;

    // Search placeholder
    const searchInput = document.getElementById("searchInput");
    if (searchInput) searchInput.placeholder = dict.search;

    // Right sidebar titles
    const boxTitles = document.querySelectorAll(".trending-box h3");
    if (boxTitles[0]) boxTitles[0].textContent = dict.todaysTopic;
    if (boxTitles[1]) boxTitles[1].textContent = dict.trendingTags;
    if (boxTitles[2]) boxTitles[2].textContent = dict.trendingCategories;

    // Landing text
    const landingTitle = document.querySelector("#landing h1");
    const landingSubtitle = document.querySelector("#landing p");
    if (landingTitle) landingTitle.textContent = dict.landingTitle;
    if (landingSubtitle) landingSubtitle.textContent = dict.landingSubtitle;

    // Dark mode button text
    const darkBtn = document.getElementById("darkToggle");
    if (darkBtn) darkBtn.textContent = dict.darkMode;
}

//------------------------------------------------------
// AUTO LANDING TRANSITION
//------------------------------------------------------
window.addEventListener("load", () => {
    setTimeout(() => {
        const landing = document.getElementById("landing");
        if (landing) landing.style.opacity = "0";
    }, 600);

    setTimeout(() => {
        const app = document.getElementById("app");
        const landing = document.getElementById("landing");
        if (app) {
            app.classList.remove("hidden");
            app.style.opacity = "1";
        }
        if (landing) landing.remove();
    }, 1600);
});

//------------------------------------------------------
// DARK MODE
//------------------------------------------------------
document.addEventListener("DOMContentLoaded", () => {
    const darkToggleBtn = document.getElementById("darkToggle");
    if (darkToggleBtn) {
        darkToggleBtn.onclick = () => {
            document.body.classList.toggle("dark");
        };
    }
});

//------------------------------------------------------
// NEWS DATA WITH RANDOM VERSIONS (5 RELIABILITY DOTS)
//------------------------------------------------------
function generateRandomVersions() {
    const ratings = ["reliable", "reliable", "questionable", "unreliable", "unreliable"];

    // shuffle
    for (let i = ratings.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [ratings[i], ratings[j]] = [ratings[j], ratings[i]];
    }

    return ratings.map(r => ({ rating: r, label: "Source" }));
}

const newsData = [
    {
        title: {
            en: "Government announces new economic policy",
            ka: "მთავრობა ახალ ეკონომიკურ პოლიტიკას აცხადებს"
        },
        summary: {
            en: "Long-term plan aims to boost national stability.",
            ka: "გრძელვადიანი გეგმა ეროვნული სტაბილურობის გაძლიერებას ისახავს მიზნად."
        },
        source: "Daily Georgia",
        category: "politics",
        tags: ["government", "economy", "policy"],
        image: "economics.jpg",
        versions: generateRandomVersions()
    },
    {
        title: {
            en: "International investors target Georgian tech startups",
            ka: "საერთაშორისო ინვესტორები ქართულ ტექნოლოგიურ სტარტაპებს უსმენენ"
        },
        summary: {
            en: "Foreign capital drives innovation forward.",
            ka: "უცხოური კაპიტალი ინოვაციებს კიდევ უფრო ააქტიურებს."
        },
        source: "Global Watch",
        category: "economy",
        tags: ["startups", "investment", "tech"],
        image: "Investors.png",
        versions: generateRandomVersions()
    },
    {
        title: {
            en: "K. Kvaratskhelia scores one more goal for his hattrick!",
            ka: "კვარაცხელიამ ჰეთრიკისთვის კიდევ ერთი გოლი გაიტანა!"
        },
        summary: {
            en: "Fans around the world celebrate his incredible talent.",
            ka: "მსოფლიოს გულშემატკივრები მის დაუჯერებელ ტალანტს ზეიმობენ."
        },
        source: "FIFA",
        category: "social",
        tags: ["football", "FIFA", "Kvara", "Kvaradona"],
        image: "kvara.jpg",
        versions: generateRandomVersions()
    },
    {
        title: {
            en: "Charity marathon in Tbilisi gathers thousands",
            ka: "საქველმოქმედო მარათონმა თბილისში ათასობით ადამიანი გააერთიანა"
        },
        summary: {
            en: "The event raised funds for local schools.",
            ka: "ღონისძიებამ ადგილობრივი სკოლებისთვის თანხა მოაგროვა."
        },
        source: "City Times",
        category: "social",
        tags: ["charity", "tbilisi", "community"],
        image: "Tbilisoba.jpg",
        versions: generateRandomVersions()
    },
    {
        title: {
            en: "NVIDIA to release SUPER RTX 50 Series in early 2026!",
            ka: "NVIDIA 2026 წლის დასაწყისში SUPER RTX 50 სერიას გამოუშვებს!"
        },
        summary: {
            en: "New 'Super' GPUs expected to dominate the market.",
            ka: "ახალი „Super“ ვიდეობარათები სავარაუდოდ ბაზარზე დომინანტები გახდებიან."
        },
        source: "NVIDIA",
        category: "tech",
        tags: ["gpu", "tech", "nvidia"],
        image: "rtx.png",
        versions: generateRandomVersions()
    },
    {
        title: {
            en: "COVID-19 spreading rapidly in Asia",
            ka: "Covid-19 აზიაში სწრაფად ვრცელდება"
        },
        summary: {
            en: "Authorities warn people to stay cautious.",
            ka: "მთავრობები მოსახლეობას სიფრთხილისკენ მოუწოდებენ."
        },
        source: "Unknown",
        category: "social",
        tags: ["covid", "pandemic", "health"],
        image: "covid.jpg",
        versions: generateRandomVersions()
    }
];

//------------------------------------------------------
// BIAS SCORE SYSTEM
//------------------------------------------------------
function calculateBias(text) {
    const keys = ["government", "opposition", "criticizes", "praises", "minister", "party"];
    let score = 0;
    const lower = text.toLowerCase();
    keys.forEach(k => {
        if (lower.includes(k)) score++;
    });
    return score;
}

//------------------------------------------------------
// RENDER NEWS (with dots + dropdown)
//------------------------------------------------------
const newsList = document.getElementById("news-list");

function renderNews(data) {
    newsList.innerHTML = "";

    data.forEach((item, index) => {
        const card = document.createElement("div");
        card.className = "news-card";
        card.dataset.index = index;

        // for bias calculation, use English text
        const score = calculateBias(item.title.en + " " + item.summary.en);

        const defaultVersion = item.versions[0];

card.innerHTML = `
    <div class="card-top-row">

        <div class="avatar-wrapper">
            <div class="avatar-main"></div>
            <div class="avatar-dot reliable"></div>
        </div>

        <div class="version-row">
            <div class="version-dots">
                ${item.versions.map((v, idx) => `
                    <div class="dot ${idx === 0 ? "active" : ""}"
                         data-version="${idx}"
                         data-rating="${v.rating}">
                    </div>
                `).join("")}
            </div>

            <select class="dot-filter">
                <option value="all">All</option>
                <option value="reliable">Reliable</option>
                <option value="questionable">Not Confirmed</option>
                <option value="unreliable">Unreliable</option>
            </select>
        </div>

    </div>


            <div class="card-content">
                <div class="title">${item.title[currentLang]}</div>
                <div class="summary">${item.summary[currentLang]}</div>

                <div class="image-box">
                    <img src="${item.image}" alt="news">
                </div>

                <div class="tags">
                    ${item.tags.map(t => `<span class="tag">#${t}</span>`).join(" ")}
                </div>

                <div class="meta">
                    Source: <span class="source-text">${item.source}</span>
                    <span class="source-badge source-${defaultVersion.rating}">
                        ${defaultVersion.rating}
                    </span>
                </div>

                <div class="meta">
                    ${item.category} • 
                    <span class="bias-badge">${score}</span>
                </div>

                <div class="meta small">
                    <span class="ai-badge">🤖 ${LANG[currentLang].aiAnalyzed}</span>
                    <span class="human-badge">👤 ${LANG[currentLang].factChecked}</span>
                </div>

                <div class="feedback">
                    <button class="fb-btn">${LANG[currentLang].agree}</button>
                    <button class="fb-btn">${LANG[currentLang].stronglyAgree}</button>
                    <button class="fb-btn">${LANG[currentLang].disagree}</button>
                    <button class="fb-btn">${LANG[currentLang].stronglyDisagree}</button>
                </div>
            </div>
        `;

        newsList.appendChild(card);
    });
}

//------------------------------------------------------
// TRENDING TAGS
//------------------------------------------------------
function generateTrendingTags() {
    const tagCount = {};
    newsData.forEach(n => {
        n.tags.forEach(tag => {
            tagCount[tag] = (tagCount[tag] || 0) + 1;
        });
    });

    const sorted = Object.entries(tagCount)
        .sort((a, b) => b[1] - a[1])
        .slice(0, 8);

    const box = document.getElementById("trending-tags");
    if (!box) return sorted;

    box.innerHTML = sorted
        .map(t => `<div class="trend-item" data-tag="${t[0]}">#${t[0]} — ${t[1]} posts</div>`)
        .join("");

    return sorted;
}

//------------------------------------------------------
// TRENDING CATEGORIES
//------------------------------------------------------
function generateTrendingCategories() {
    const categoryCount = {};
    newsData.forEach(n => {
        categoryCount[n.category] = (categoryCount[n.category] || 0) + 1;
    });

    const sorted = Object.entries(categoryCount)
        .sort((a, b) => b[1] - a[1]);

    const box = document.getElementById("trending-categories");
    if (!box) return sorted;

    box.innerHTML = sorted
        .map(c => `<div class="trend-item" data-category="${c[0]}">${c[0]} — ${c[1]} posts</div>`)
        .join("");

    return sorted;
}

//------------------------------------------------------
// TODAY'S TOPIC (most frequent tag)
//------------------------------------------------------
function generateTodaysTopic() {
    const trendingTags = generateTrendingTags();
    if (trendingTags.length === 0) return;

    const topTag = trendingTags[0][0];
    const el = document.getElementById("todays-topic");
    if (!el) return;

    el.innerHTML = `<div class="trend-item" data-tag="${topTag}">#${topTag}</div>`;
}

//------------------------------------------------------
// CLICK HANDLER (tags, categories, dots, dropdown)
//------------------------------------------------------
document.addEventListener("click", (e) => {
    // Ignore clicks on filter buttons here
    if (e.target.classList.contains("filter-btn")) return;

    // Dots (reliability switch)
    if (e.target.classList.contains("dot")) {
        const dot = e.target;
        const card = dot.closest(".news-card");
        const idx = parseInt(card.dataset.index, 10);
        const versionIdx = parseInt(dot.dataset.version, 10);
        const version = newsData[idx].versions[versionIdx];

        // highlight dot
        card.querySelectorAll(".dot").forEach(d => d.classList.remove("active"));
        dot.classList.add("active");

        // update badge
        const badge = card.querySelector(".source-badge");
        badge.className = "source-badge source-" + version.rating;
        badge.textContent = version.rating;

        // update big avatar reliability dot
        const bigDot = card.querySelector(".avatar-dot");
        bigDot.className = "avatar-dot " + version.rating;


        return;
    }

    // Dropdown filter inside card
    if (e.target.classList.contains("dot-filter")) {
        const select = e.target;
        const filter = select.value;
        const card = select.closest(".news-card");

        card.querySelectorAll(".dot").forEach(dot => {
            if (filter === "all" || dot.dataset.rating === filter) {
                dot.style.opacity = "1";
                dot.style.pointerEvents = "auto";
            } else {
                dot.style.opacity = "0.3";
                dot.style.pointerEvents = "none";
            }
        });

        return;
    }

    // Trending tag clicked
    if (e.target.dataset.tag) {
        const tag = e.target.dataset.tag;
        const filtered = newsData.filter(n => n.tags.includes(tag));
        renderNews(filtered);
        return;
    }

    // Trending category clicked
    if (e.target.dataset.category) {
        const category = e.target.dataset.category;
        const filtered = newsData.filter(n => n.category === category);
        renderNews(filtered);
        return;
    }

    // Tag inside news card
    if (e.target.classList.contains("tag")) {
        const tag = e.target.innerText.replace("#", "");
        const filtered = newsData.filter(n => n.tags.includes(tag));
        renderNews(filtered);
        return;
    }
});

//------------------------------------------------------
// FILTER BUTTONS (Left Sidebar)
//------------------------------------------------------
document.querySelectorAll(".filter-btn").forEach(btn => {
    btn.addEventListener("click", () => {
        const cat = btn.dataset.category.trim();

        if (cat === "all") {
            renderNews(newsData);
            return;
        }

        const filtered = newsData.filter(n => n.category === cat);
        renderNews(filtered);
    });
});

//------------------------------------------------------
// LIVE SEARCH
//------------------------------------------------------
document.getElementById("searchInput").addEventListener("input", (e) => {
    const text = e.target.value.toLowerCase();

    const filtered = newsData.filter(n =>
        n.title.en.toLowerCase().includes(text) ||
        n.summary.en.toLowerCase().includes(text) ||
        n.tags.some(tag => tag.toLowerCase().includes(text.replace("#", "")))
    );

    renderNews(filtered);
});

//------------------------------------------------------
// LANGUAGE SWITCH + INITIAL RENDER
//------------------------------------------------------
document.addEventListener("DOMContentLoaded", () => {
    // language from storage
    let saved = null;
    try {
        saved = localStorage.getItem("veritasi_lang");
    } catch (e) {}

    if (saved && (saved === "en" || saved === "ka")) {
        currentLang = saved;
    } else {
        currentLang = "en";
    }

    applyLanguage(currentLang);
    renderNews(newsData);
    generateTrendingTags();
    generateTrendingCategories();
    generateTodaysTopic();

    const langBtn = document.getElementById("langSwitch");
    const enFlag = document.getElementById("flagEN");
    const kaFlag = document.getElementById("flagKA");

    if (langBtn && enFlag && kaFlag) {
        langBtn.addEventListener("click", () => {
            currentLang = currentLang === "en" ? "ka" : "en";
            applyLanguage(currentLang);
            renderNews(newsData);

            // flag animation
            enFlag.classList.add("flag-switch-anim");
            kaFlag.classList.add("flag-switch-anim");

            setTimeout(() => {
                enFlag.classList.remove("flag-switch-anim");
                kaFlag.classList.remove("flag-switch-anim");
            }, 250);
        });
    }
});
