const cityDistricts = {
    "Алматы": [
        "Жетісу ауданы (Айнабұлақ, Құлагер, Кемел)",
        "Бостандық ауданы (Орбита, Көктем, Атакент)",
        "Әуезов ауданы (Ақсай, Мамыр, Таугүл)",
        "Алмалы ауданы (Тастақ, Самал, Орталық)",
        "Медеу ауданы (Горный Гигант, Думан, Самал)",
        "Наурызбай ауданы (Таусамалы, Қалқаман, Шұғыла)",
        "Алатау ауданы (Ақбұлақ, Шаңырақ, Нұркент)",
        "Түрксіб ауданы (Маяк, Жас Қанат, Алтай)"
    ],
    "Астана": [
        "Есіл ауданы (Чубары, Комсомольский, Пригородный)",
        "Нұра ауданы (Үркер, Тельман, Жағалау маңы)",
        "Алматы ауданы (Юго-Восток, Промышленный, Шұбар)",
        "Сарыарқа ауданы (Көктал-1/2, Теміржолшылар)",
        "Байқоңыр ауданы (Киров, Өндіріс)"
    ],
    "Шымкент": [
        "Қаратау ауданы (Нұрсәт, Бозарық, Сайрам)",
        "Әл-Фараби ауданы (Орталық, Театр, Парк)",
        "Абай ауданы (Тұран, Қайтпас, Самал)",
        "Еңбекші ауданы (Чапаевка, Ынтымақ)"
    ],
    "Қарағанды": [
        "Қазыбек би атындағы аудан (Орталық, Степной-1/2, Гульдер)",
        "Әлихан Бөкейхан атындағы аудан (Майқұдық, Голубые Пруды, Восток)"
    ],
    "Ақтөбе": [
        "Астана ауданы (Батыс-2, 11-мкр, Нұр Ақтөбе)",
        "Алматы ауданы (Есет батыр, Жилгородок, Курмыш)"
    ],
    "Өскемен": [
        "Орталық аудан (КШТ, Стрелка, Самал)",
        "Сол жағалау / Аблакетка (Меновное, Защита)"
    ],
    "Павлодар": [
        "Солтүстік / Орталық (Химгородки, Сарыарқа, Дачный)",
        "Оңтүстік / Затон (Усолка, Зеленстрой)"
    ],
    "Атырау": [
        "Авангард (Авангард-1/2/3/4, Привокзальный)",
        "Нұрсая / Жилгородок (Нұрсая, Балықшы, Алмагүл)"
    ],
    "Ақтау": [
        "Теңіз жағалауы (1-15 шағынаудандар)",
        "Жаңа шағынаудандар (16-34 шағынаудандар)"
    ],
    "Тараз": [
        "Жібек Жолы / Орталық (1-15 шағынаудандар)",
        "Қаратау / Сүлейменов (Ақбулым, Шөлдала)"
    ],
    "Семей": [
        "Орталық / Сол жағалау (Жаңасемей, Цементный, Восточный)",
        "Оң жағалау (Энергетик, Красный Кордон, Мир)"
    ],
    "Қостанай": [
        "Орталық / КСК (Юбилейный, Аэропорт, Наурыз)",
        "Железнодорожный / 8-мкр (Дружба, Костанай-2)"
    ]
};

const photoSets = [
    ["https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?auto=format&fit=crop&w=900&q=80", "https://images.unsplash.com/photo-1484154218962-a197022b5858?auto=format&fit=crop&w=600&q=80", "https://images.unsplash.com/photo-1505691938895-1758d7feb511?auto=format&fit=crop&w=600&q=80"],
    ["https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?auto=format&fit=crop&w=900&q=80", "https://images.unsplash.com/photo-1484154218962-a197022b5858?auto=format&fit=crop&w=600&q=80", "https://images.unsplash.com/photo-1502005229762-cf1b2da7c5d6?auto=format&fit=crop&w=600&q=80"],
    ["https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?auto=format&fit=crop&w=900&q=80", "https://images.unsplash.com/photo-1484154218962-a197022b5858?auto=format&fit=crop&w=600&q=80", "https://images.unsplash.com/photo-1536376072261-38c75010e6c9?auto=format&fit=crop&w=600&q=80"],
    ["https://images.unsplash.com/photo-1493809842364-78817add7ffb?auto=format&fit=crop&w=900&q=80", "https://images.unsplash.com/photo-1484154218962-a197022b5858?auto=format&fit=crop&w=600&q=80", "https://images.unsplash.com/photo-1505691938895-1758d7feb511?auto=format&fit=crop&w=600&q=80"],
    ["https://images.unsplash.com/photo-1536376072261-38c75010e6c9?auto=format&fit=crop&w=900&q=80", "https://images.unsplash.com/photo-1484154218962-a197022b5858?auto=format&fit=crop&w=600&q=80", "https://images.unsplash.com/photo-1502005229762-cf1b2da7c5d6?auto=format&fit=crop&w=600&q=80"],
    ["https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?auto=format&fit=crop&w=900&q=80", "https://images.unsplash.com/photo-1484154218962-a197022b5858?auto=format&fit=crop&w=600&q=80", "https://images.unsplash.com/photo-1505691938895-1758d7feb511?auto=format&fit=crop&w=600&q=80"]
];

const landlordPool = [
    "Арман Сүлейменов", "Гүлнар Қасымова", "Бауыржан Ермеков",
    "Дамир Оспанов", "Әсел Нұрланқызы", "Нұрлан Әбдірахманов",
    "Марат Жұмабеков", "Айгүл Төлегенова", "Ержан Серікұлы",
    "Динара Қайратқызы", "Серік Мұхамеджанов", "Жанна Бекболатқызы"
];

const occupancyRules = [
    "1–2 адамға (жеке немесе жұпқа)",
    "1–3 адамға (отбасы немесе екі тұрғынға)",
    "2–4 адамға (отбасылық тұруға)",
    "4–6 адамға (кең отбасыға)"
];

const CONTACT_PHONE = "+7 700 306 4729";
const CONTACT_WHATSAPP = "77003064729";

// 12 қала × 8 хабарландыру + алғашқы 9 қалада 1-ден қосымша = 105
const listingPlans = [
    { rooms: 2, dealType: "rent" },
    { rooms: 1, dealType: "rent" },
    { rooms: 3, dealType: "buy" },
    { rooms: 3, dealType: "rent" },
    { rooms: 2, dealType: "buy" },
    { rooms: 1, dealType: "buy" },
    { rooms: 4, dealType: "buy" },
    { rooms: 4, dealType: "rent" }
];
const extraPlan = { rooms: 2, dealType: "rent" };
const EXTRA_CITY_COUNT = 9;

function generateCatalog() {
    const items = [];
    let id = 1001;
    let n = 0;

    Object.keys(cityDistricts).forEach((city, cIdx) => {
        const districts = cityDistricts[city];
        const plans = listingPlans.concat(cIdx < EXTRA_CITY_COUNT ? [extraPlan] : []);

        plans.forEach((plan, i) => {
            const district = districts[i % districts.length];
            const subIdx = Math.floor(i / districts.length);
            const match = district.match(/\(([^)]+)\)/);
            const subAreas = match ? match[1].split(",").map(s => s.trim()) : ["Орталық"];
            const microdistrict = `${subAreas[subIdx % subAreas.length]} ықшамауданы`;

            const { dealType, rooms } = plan;
            const area = rooms * 24 + 14 + ((n * 7) % 13);
            const house = ((n * 11) % 90) + 3;
            const floor = ((n * 5) % 14) + 2;
            const big = city === "Алматы" || city === "Астана";

            const price = dealType === "rent"
                ? (big ? 125000 : 95000) + (rooms - 1) * 55000 + ((n * 3 + i) % 6) * 10000
                : (big ? 24000000 : 16000000) + (rooms - 1) * 11000000 + ((n * 2 + i) % 5) * 1500000;

            const images = photoSets[n % photoSets.length];
            const maxPeople = dealType === "buy" ? occupancyRules[3] : occupancyRules[rooms - 1];
            const paymentTerms = dealType === "rent"
                ? "Төлем ай сайын жүргізіледі; коммуналдық қызметтер есептегіш бойынша бөлек есептеледі."
                : "Қолма-қол және банк ипотекасы арқылы рәсімдеуге болады; құжаттар тексеруге дайын.";

            items.push({
                id: id++,
                dealType,
                city,
                district,
                microdistrict,
                title: `${microdistrict}, ${rooms} бөлмелі пәтер, ${area} м²`,
                address: `${microdistrict}, ${house}-үй, ${floor}-қабат`,
                price,
                rooms,
                area,
                maxPeople,
                landlordName: landlordPool[(n + cIdx) % landlordPool.length],
                phone: CONTACT_PHONE,
                whatsapp: CONTACT_WHATSAPP,
                images,
                description: `${city} қаласы, ${district.split(" (")[0]} (${microdistrict}) аумағындағы ${rooms} бөлмелі пәтер. Ауданы — ${area} м², ${floor}-қабат. ${paymentTerms}`
            });
            n++;
        });
    });

    return items;
}

const initialCatalog = generateCatalog();
const storedCatalog = JSON.parse(localStorage.getItem("qp_apartments_v2"));
let apartments = (storedCatalog && storedCatalog.length >= initialCatalog.length) ? storedCatalog : initialCatalog;
if (!storedCatalog || storedCatalog.length < initialCatalog.length) {
    localStorage.setItem("qp_apartments_v2", JSON.stringify(apartments));
}
localStorage.removeItem("qp_apartments_v2");

// Сурет жүктелмесе — бос орынның орнына нейтрал фон
const IMG_FALLBACK = "data:image/svg+xml," + encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 900 600"><rect width="900" height="600" fill="#E7EAEE"/></svg>');
document.addEventListener("error", e => {
    if (e.target.tagName === "IMG" && !e.target.dataset.fb) { e.target.dataset.fb = "1"; e.target.src = IMG_FALLBACK; }
}, true);

let currentUser = JSON.parse(localStorage.getItem("qp_user")) || null;
let favorites = JSON.parse(localStorage.getItem("qp_favorites")) || [];
let viewedHistory = JSON.parse(localStorage.getItem("qp_viewed")) || [];
let notifications = JSON.parse(localStorage.getItem("qp_notifs_v2")) || [
    { text: `Базада ${Object.keys(cityDistricts).length} қала бойынша ${apartments.length} пәтер тіркелген.`, time: "Жаңа ғана" }
];

let currentDealFilter = "all";
let currentPageNum = 1;
const pageSize = 18;
let selectedRole = "tenant";

function formatTenge(value) {
    return `${Number(value).toString().replace(/\B(?=(\d{3})+(?!\d))/g, " ")} ₸`;
}

function populateCityDropdowns() {
    const cities = Object.keys(cityDistricts);

    const filterCity = document.getElementById("filterCity");
    if (filterCity) {
        const prev = filterCity.value || "all";
        filterCity.innerHTML = `<option value="all">Барлық қалалар</option>` +
            cities.map(c => `<option value="${c}">${c}</option>`).join("");
        filterCity.value = prev;
    }

    const modalCity = document.getElementById("modalCitySelect");
    if (modalCity) {
        const prevM = modalCity.value || "Алматы";
        modalCity.innerHTML = cities.map(c => `<option value="${c}">${c}</option>`).join("");
        modalCity.value = prevM;
    }

    const newCity = document.getElementById("newCity");
    if (newCity) {
        const prevN = newCity.value || "Алматы";
        newCity.innerHTML = cities.map(c => `<option value="${c}">${c}</option>`).join("");
        newCity.value = prevN;
    }
}

function buildHeaderAndModals() {
    const page = document.body.dataset.page;
    const savedCity = localStorage.getItem("qp_selected_city") || "Алматы";

    const header = document.getElementById("appHeader");
    if (header) {
        header.innerHTML = `
            <div class="header-inner">
                <a href="index.html" class="brand-link">
                    <div class="brand-mark"><i class="ph-fill ph-buildings"></i></div>
                    <div class="brand-name">QazaqPrime</div>
                </a>

                <nav class="main-nav">
                    <a href="index.html" class="nav-item ${page === "catalog" ? "active" : ""}">
                        <i class="ph ph-squares-four"></i> Каталог
                    </a>
                    <a href="favorites.html" class="nav-item ${page === "favorites" ? "active" : ""}">
                        <i class="ph ph-heart"></i> Ұнағандар <span class="nav-count" id="favCountBadge">${favorites.length}</span>
                    </a>
                    <a href="viewed.html" class="nav-item ${page === "viewed" ? "active" : ""}">
                        <i class="ph ph-clock-counter-clockwise"></i> Қаралғандар <span class="nav-count" id="viewedCountBadge">${viewedHistory.length}</span>
                    </a>
                    ${currentUser && currentUser.role === "landlord" ? `
                        <a href="add-apartment.html" class="nav-item ${page === "add-apt" ? "active" : ""}">
                            <i class="ph ph-plus-circle"></i> Пәтер қосу
                        </a>
                    ` : ""}
                    <a href="profile.html" class="nav-item ${page === "profile" ? "active" : ""}">
                        <i class="ph ph-user"></i> Кабинет
                    </a>
                </nav>

                <div class="header-controls">
                    <button type="button" class="region-trigger" onclick="openCityModal()">
                        <i class="ph-fill ph-map-pin" style="color: var(--brand-accent);"></i>
                        <span id="currentCityLabel">${savedCity}</span>
                        <i class="ph ph-caret-down"></i>
                    </button>

                    <div class="notif-box">
                        <button type="button" class="btn btn-light btn-sm" onclick="toggleNotifDropdown()" aria-label="Хабарламалар">
                            <i class="ph ph-bell" style="font-size: 16px;"></i>
                            <span class="unread-dot" id="notifDot"></span>
                        </button>
                        <div class="notif-dropdown" id="notifPanel">
                            <div class="notif-top">
                                <span>Хабарламалар</span>
                                <button type="button" class="notif-clear" onclick="clearNotifications()">Тазарту</button>
                            </div>
                            <div class="notif-items" id="notifList"></div>
                        </div>
                    </div>

                    ${currentUser ? `
                        <a href="profile.html" class="btn btn-light btn-sm">
                            <i class="ph-fill ph-check-circle" style="color: var(--ok-color);"></i>
                            ${currentUser.name.split(" ")[0]}
                        </a>
                    ` : `
                        <button type="button" class="btn btn-dark btn-sm" onclick="openAuthModal()">
                            Кіру / Тіркелу
                        </button>
                    `}
                </div>
            </div>
        `;
    }

    const modals = document.getElementById("globalModals");
    if (modals) {
        modals.innerHTML = `
            <div class="modal-backdrop" id="cityModal">
                <div class="modal-dialog">
                    <div class="modal-top">
                        <h3>Қала және аудан таңдау</h3>
                        <button type="button" class="modal-close" onclick="closeModal('cityModal')">&times;</button>
                    </div>
                    <div class="modal-content">
                        <p style="font-size: 13.5px; color: var(--ink-secondary); margin-bottom: 14px;">
                            Іздеу нәтижелерін бейімдеу үшін қаланы және негізгі ауданды көрсетіңіз:
                        </p>
                        <div class="field" style="margin-bottom: 12px;">
                            <label>Қала</label>
                            <select class="input-control" id="modalCitySelect" onchange="updateModalDistricts()"></select>
                        </div>
                        <div class="field" style="margin-bottom: 18px;">
                            <label>Аудан және ықшамаудандар</label>
                            <select class="input-control" id="modalDistrictSelect">
                                <option value="all">Барлық аудандар</option>
                            </select>
                        </div>
                        <button type="button" class="btn btn-dark" style="width: 100%;" onclick="confirmCitySelection()">
                            Сақтау
                        </button>
                    </div>
                </div>
            </div>

            <div class="modal-backdrop" id="authModal">
                <div class="modal-dialog">
                    <div class="modal-top">
                        <h3>Тіркелу</h3>
                        <button type="button" class="modal-close" onclick="closeModal('authModal')">&times;</button>
                    </div>
                    <div class="modal-content">
                        <div id="authStep1">
                            <label style="display:block; font-size:11px; font-weight:700; text-transform:uppercase; color:var(--ink-muted); margin-bottom:8px;">
                                Пайдаланушы рөлі
                            </label>
                            <div class="role-picker">
                                <div class="role-option selected" id="roleTenant" onclick="selectRole('tenant')">
                                    <i class="ph ph-user" style="font-size: 22px;"></i>
                                    <div style="font-size: 13.5px; font-weight: 700; margin-top: 4px;">Арендатор / Сатып алушы</div>
                                    <div style="font-size: 11.5px; color: var(--ink-muted);">Пәтер қарау және сақтау</div>
                                </div>
                                <div class="role-option" id="roleLandlord" onclick="selectRole('landlord')">
                                    <i class="ph ph-key" style="font-size: 22px;"></i>
                                    <div style="font-size: 13.5px; font-weight: 700; margin-top: 4px;">Арендодатель</div>
                                    <div style="font-size: 11.5px; color: var(--ink-muted);">Хабарландыру орналастыру</div>
                                </div>
                            </div>

                            <div class="field" style="margin-bottom: 11px;">
                                <label>Аты-жөні</label>
                                <input type="text" class="input-control" id="authName" placeholder="Аты-жөніңізді енгізіңіз">
                            </div>

                            <div class="field" style="margin-bottom: 16px;">
                                <label>Телефон нөмірі</label>
                                <input type="tel" class="input-control" id="authPhone" placeholder="+7 777 000 00 00">
                            </div>

                            <button type="button" class="btn btn-dark" style="width: 100%;" onclick="registerUser()">
                                Тіркелу
                            </button>
                        </div>
                    </div>
                </div>
            </div>

            <div class="modal-backdrop" id="detailModal">
                <div class="modal-dialog wide">
                    <div class="modal-top">
                        <h3 id="detailModalTitle">Пәтер туралы мәлімет</h3>
                        <button type="button" class="modal-close" onclick="closeModal('detailModal')">&times;</button>
                    </div>
                    <div class="modal-content" id="detailModalBody"></div>
                </div>
            </div>
        `;
    }

    populateCityDropdowns();
}

document.addEventListener("DOMContentLoaded", () => {
    buildHeaderAndModals();
    renderNotifications();

    const page = document.body.dataset.page;

    if (page === "catalog") {
        const savedCity = localStorage.getItem("qp_selected_city");
        const savedDistrict = localStorage.getItem("qp_selected_district") || "all";

        if (!savedCity) {
            updateModalDistricts();
            setTimeout(() => openModal("cityModal"), 350);
        } else {
            document.getElementById("filterCity").value = savedCity;
            onFilterCityChange(false);
            if (savedDistrict !== "all") {
                document.getElementById("filterDistrict").value = savedDistrict;
            }
        }
        applyFilters();
    }

    if (page === "favorites") {
        const favItems = apartments.filter(a => favorites.includes(a.id));
        renderListingCards(favItems, "favoritesGrid");
    }

    if (page === "viewed") {
        const viewedItems = viewedHistory.map(id => apartments.find(a => a.id === id)).filter(Boolean);
        renderListingCards(viewedItems, "viewedGrid");
    }

    if (page === "add-apt") {
        if (!currentUser || currentUser.role !== "landlord") {
            document.getElementById("addAptContainer").innerHTML = `
                <div class="empty-box" style="border: none; padding: 32px 12px;">
                    <i class="ph ph-lock"></i>
                    <h4>Арендодатель рөлі қажет</h4>
                    <p style="font-size: 13.5px; color: var(--ink-muted); margin: 6px 0 16px;">
                        Жаңа пәтер қосу үшін жүйеге «Арендодатель» ретінде кіріңіз.
                    </p>
                    <button type="button" class="btn btn-dark" onclick="openAuthModal()">Кіру / Тіркелу</button>
                </div>
            `;
        } else {
            updateNewDistricts();
        }
    }

    if (page === "profile") {
        renderProfileView();
    }
});

function openCityModal() {
    populateCityDropdowns();
    updateModalDistricts();
    openModal("cityModal");
}

function updateModalDistricts() {
    const city = document.getElementById("modalCitySelect").value;
    const select = document.getElementById("modalDistrictSelect");
    select.innerHTML = `<option value="all">Барлық аудандар</option>` +
        (cityDistricts[city] || []).map(d => `<option value="${d}">${d}</option>`).join("");
}

function confirmCitySelection() {
    const city = document.getElementById("modalCitySelect").value;
    const district = document.getElementById("modalDistrictSelect").value;

    localStorage.setItem("qp_selected_city", city);
    localStorage.setItem("qp_selected_district", district);
    document.getElementById("currentCityLabel").innerText = city;

    if (document.body.dataset.page === "catalog") {
        currentPageNum = 1;
        document.getElementById("filterCity").value = city;
        onFilterCityChange(false);
        if (district !== "all") {
            document.getElementById("filterDistrict").value = district;
        }
        applyFilters();
    }

    closeModal("cityModal");
    addNotification(`Таңдалған аймақ сақталды: ${city}${district !== "all" ? ` — ${district.split(" (")[0]}` : ""}.`);
    showToast(`Қала таңдалды: ${city}`);
}

function onFilterCityChange(shouldApply = true) {
    const city = document.getElementById("filterCity").value;
    const select = document.getElementById("filterDistrict");
    select.innerHTML = `<option value="all">Барлық аудандар</option>`;

    if (city !== "all" && cityDistricts[city]) {
        select.innerHTML += cityDistricts[city]
            .map(d => `<option value="${d}">${d}</option>`)
            .join("");
    }
    currentPageNum = 1;
    if (shouldApply) applyFilters();
}

function updateNewDistricts() {
    const city = document.getElementById("newCity").value;
    const select = document.getElementById("newDistrict");
    select.innerHTML = (cityDistricts[city] || [])
        .map(d => `<option value="${d}">${d}</option>`)
        .join("");
}

function openAuthModal() {
    openModal("authModal");
}

function selectRole(role) {
    selectedRole = role;
    document.getElementById("roleTenant").classList.toggle("selected", role === "tenant");
    document.getElementById("roleLandlord").classList.toggle("selected", role === "landlord");
}

function registerUser() {
    const name = document.getElementById("authName").value.trim();
    const phone = document.getElementById("authPhone").value.trim();

    if (!name || phone.replace(/\D/g, "").length < 10) {
        showToast("Аты-жөніңізді және телефон нөміріңізді дұрыс енгізіңіз.");
        return;
    }

    currentUser = {
        name,
        phone,
        role: selectedRole,
        registeredAt: new Date().toLocaleDateString("kk-KZ")
    };
    localStorage.setItem("qp_user", JSON.stringify(currentUser));
    closeModal("authModal");
    addNotification(`${name}, сіз сәтті тіркелдіңіз.`);
    location.reload();
}

function logoutUser() {
    localStorage.removeItem("qp_user");
    window.location.href = "index.html";
}

function setDealFilter(type, btn) {
    currentDealFilter = type;
    currentPageNum = 1;
    document.querySelectorAll(".mode-btn:not(.cheapest-action)").forEach(b => b.classList.remove("active"));
    if (btn) btn.classList.add("active");
    applyFilters();
}

function getFilteredApartments() {
    const city = document.getElementById("filterCity").value;
    const district = document.getElementById("filterDistrict").value;
    const rooms = document.getElementById("filterRooms").value;
    const maxPrice = parseFloat(document.getElementById("filterMaxPrice").value);
    const sortBy = document.getElementById("sortSelect").value;

    const list = apartments.filter(apt => {
        if (currentDealFilter !== "all" && apt.dealType !== currentDealFilter) return false;
        if (city !== "all" && apt.city !== city) return false;
        if (district !== "all" && apt.district !== district) return false;
        if (rooms !== "all") {
            if (rooms === "4" && apt.rooms < 4) return false;
            if (rooms !== "4" && apt.rooms !== parseInt(rooms, 10)) return false;
        }
        if (!isNaN(maxPrice) && maxPrice > 0 && apt.price > maxPrice) return false;
        return true;
    });

    if (sortBy === "price_asc") list.sort((a, b) => a.price - b.price);
    else if (sortBy === "price_desc") list.sort((a, b) => b.price - a.price);
    else if (sortBy === "area_desc") list.sort((a, b) => b.area - a.area);

    return list;
}

function renderCheapestByCity() {
    const box = document.getElementById("cheapCities");
    if (!box) return;

    const cheapest = {};
    apartments.forEach(a => {
        if (!cheapest[a.city] || a.price < cheapest[a.city].price) cheapest[a.city] = a;
    });

    box.innerHTML = Object.keys(cityDistricts).filter(c => cheapest[c]).map(c => {
        const a = cheapest[c];
        return `
            <button type="button" class="cheap-card" onclick="openApartmentDetail(${a.id})">
                <span class="cheap-city"><i class="ph-fill ph-map-pin"></i> ${c}</span>
                <span class="cheap-price">${formatTenge(a.price)}${a.dealType === "rent" ? " <small>/ ай</small>" : ""}</span>
                <span class="cheap-meta">${a.rooms}-бөлм. · ${a.area} м² · ${a.dealType === "rent" ? "Жалға" : "Сату"}</span>
            </button>`;
    }).join("");
}

function applyFilters() {
    if (document.body.dataset.page !== "catalog") return;
    renderCheapestByCity();

    const filtered = getFilteredApartments();
    const cheapestItem = filtered.length ? [...filtered].sort((a, b) => a.price - b.price)[0] : null;

    document.getElementById("resultsCount").innerText = filtered.length;

    const totalPages = Math.max(1, Math.ceil(filtered.length / pageSize));
    if (currentPageNum > totalPages) currentPageNum = totalPages;

    const start = (currentPageNum - 1) * pageSize;
    const pageSlice = filtered.slice(start, start + pageSize);

    document.getElementById("pageSummaryInfo").innerText = filtered.length > 0
        ? `${start + 1}–${Math.min(start + pageSize, filtered.length)} / ${filtered.length} ұсыныс`
        : "";

    renderListingCards(pageSlice, "catalogGrid", cheapestItem ? cheapestItem.id : null);
    renderPagination(totalPages);
}

function renderPagination(totalPages) {
    const bar = document.getElementById("paginationBar");
    if (!bar) return;

    if (totalPages <= 1) {
        bar.innerHTML = "";
        return;
    }

    let html = "";
    const maxButtons = 7;
    let startPage = Math.max(1, currentPageNum - 3);
    let endPage = Math.min(totalPages, startPage + maxButtons - 1);
    if (endPage - startPage < maxButtons - 1) {
        startPage = Math.max(1, endPage - maxButtons + 1);
    }

    if (currentPageNum > 1) {
        html += `<button type="button" class="page-num" onclick="goToPage(${currentPageNum - 1})">←</button>`;
    }
    for (let p = startPage; p <= endPage; p++) {
        html += `<button type="button" class="page-num ${p === currentPageNum ? "active" : ""}" onclick="goToPage(${p})">${p}</button>`;
    }
    if (currentPageNum < totalPages) {
        html += `<button type="button" class="page-num" onclick="goToPage(${currentPageNum + 1})">→</button>`;
    }

    bar.innerHTML = html;
}

function goToPage(pageNum) {
    currentPageNum = pageNum;
    applyFilters();
    window.scrollTo({ top: 220, behavior: "smooth" });
}

function highlightCheapest() {
    document.getElementById("sortSelect").value = "price_asc";
    currentPageNum = 1;
    applyFilters();
    showToast("Ең арзан ұсыныстар бірінші көрсетілді.");
}

function resetFilters() {
    currentDealFilter = "all";
    currentPageNum = 1;
    document.querySelectorAll(".mode-btn:not(.cheapest-action)").forEach((b, i) => b.classList.toggle("active", i === 0));
    document.getElementById("filterCity").value = "all";
    document.getElementById("filterDistrict").innerHTML = `<option value="all">Барлық аудандар</option>`;
    document.getElementById("filterRooms").value = "all";
    document.getElementById("filterMaxPrice").value = "";
    document.getElementById("sortSelect").value = "default";
    applyFilters();
}

function renderListingCards(list, containerId, cheapestId = null) {
    const container = document.getElementById(containerId);
    if (!container) return;

    if (!list.length) {
        container.innerHTML = `
            <div class="empty-box">
                <i class="ph ph-buildings"></i>
                <h4>Сәйкес пәтерлер табылмады</h4>
                <p style="font-size: 13px; color: var(--ink-muted); margin-top: 4px;">
                    Басқа аудан, баға немесе бөлме санын таңдап көріңіз.
                </p>
            </div>
        `;
        return;
    }

    container.innerHTML = list.map(apt => {
        const isFav = favorites.includes(apt.id);
        const isCheapest = apt.id === cheapestId;
        const perSqm = Math.round(apt.price / apt.area);
        const districtShort = apt.district.split(" (")[0];

        return `
            <article class="property-card ${isCheapest ? "is-cheapest" : ""}">
                <div class="card-media" onclick="openApartmentDetail(${apt.id})">
                    <img src="${apt.images[0]}" alt="${apt.title}" loading="lazy">
                    <div class="card-tags">
                        <span class="tag ${apt.dealType === "rent" ? "tag-rent" : "tag-buy"}">
                            ${apt.dealType === "rent" ? "Жалға беру" : "Сату"}
                        </span>
                        ${isCheapest ? `<span class="tag tag-best">Ең арзан</span>` : ""}
                    </div>
                    <button type="button" class="bookmark-btn ${isFav ? "saved" : ""}" onclick="event.stopPropagation(); toggleFavorite(${apt.id})" title="Ұнағандарға сақтау">
                        <i class="${isFav ? "ph-fill" : "ph"} ph-heart"></i>
                    </button>
                </div>

                <div class="card-content">
                    <div class="price-row">
                        <div>
                            <span class="price-value">${formatTenge(apt.price)}</span>
                            <span class="price-period">${apt.dealType === "rent" ? "/ ай" : ""}</span>
                        </div>
                        <span class="unit-rate">${formatTenge(perSqm)} / м²</span>
                    </div>

                    <div class="property-title" onclick="openApartmentDetail(${apt.id})">${apt.title}</div>
                    <div class="property-place">
                        <i class="ph-fill ph-map-pin" style="color: var(--brand-accent);"></i>
                        <span>${apt.city}, ${districtShort}${apt.microdistrict ? ` · ${apt.microdistrict}` : ""}</span>
                    </div>

                    <div class="spec-strip">
                        <div class="spec-cell"><i class="ph ph-door"></i> ${apt.rooms} бөлме</div>
                        <div class="spec-cell"><i class="ph ph-arrows-out-simple"></i> ${apt.area} м²</div>
                        <div class="spec-cell"><i class="ph ph-users"></i> ${apt.maxPeople.split(" ")[0]}</div>
                    </div>

                    <div class="card-actions">
                        <button type="button" class="btn btn-dark btn-sm" onclick="openApartmentDetail(${apt.id})">Мәлімет</button>
                        <a href="https://wa.me/${apt.whatsapp}?text=Сәлеметсіз%20бе!%20«${encodeURIComponent(apt.title)}»%20хабарландыруы%20бойынша%20хабарласып%20тұрмын." target="_blank" class="btn btn-wa btn-sm">
                            <i class="ph-fill ph-whatsapp-logo" style="font-size: 16px;"></i> WhatsApp
                        </a>
                    </div>
                </div>
            </article>
        `;
    }).join("");
}

function openApartmentDetail(id) {
    const apt = apartments.find(a => a.id === id);
    if (!apt) return;

    viewedHistory = [id, ...viewedHistory.filter(x => x !== id)];
    localStorage.setItem("qp_viewed", JSON.stringify(viewedHistory));
    const badge = document.getElementById("viewedCountBadge");
    if (badge) badge.innerText = viewedHistory.length;

    const isFav = favorites.includes(apt.id);
    document.getElementById("detailModalTitle").innerText = apt.title;

    document.getElementById("detailModalBody").innerHTML = `
        <div class="gallery-layout">
            <img id="mainDetailImg" class="gallery-main" src="${apt.images[0]}" alt="${apt.title}">
            <div class="gallery-side">
                <img src="${apt.images[1] || apt.images[0]}" onclick="document.getElementById('mainDetailImg').src = this.src" alt="Бөлме көрінісі">
                <img src="${apt.images[2] || apt.images[0]}" onclick="document.getElementById('mainDetailImg').src = this.src" alt="Интерьер">
            </div>
        </div>

        <div style="display: flex; align-items: center; justify-content: space-between; gap: 12px; flex-wrap: wrap;">
            <div>
                <span class="tag ${apt.dealType === "rent" ? "tag-rent" : "tag-buy"}">
                    ${apt.dealType === "rent" ? "Жалға алу" : "Сатып алу"}
                </span>
                <div style="margin-top: 6px;">
                    <span class="price-value" style="font-size: 24px;">${formatTenge(apt.price)}</span>
                    <span class="price-period">${apt.dealType === "rent" ? "/ айына" : ""}</span>
                </div>
            </div>
            <button type="button" class="btn btn-light btn-sm" onclick="toggleFavorite(${apt.id}); openApartmentDetail(${apt.id});">
                <i class="${isFav ? "ph-fill" : "ph"} ph-heart" style="color: ${isFav ? "var(--danger-color)" : "inherit"};"></i>
                ${isFav ? "Ұнағандарда" : "Сақтау"}
            </button>
        </div>

        <p style="margin-top: 10px; font-size: 13.5px; color: var(--ink-secondary);">
            <strong>Мекенжайы:</strong> ${apt.city}, ${apt.district}, ${apt.address}
        </p>

        <div class="specs-table">
            <div class="spec-box"><span>Бөлме саны</span><strong>${apt.rooms} бөлме</strong></div>
            <div class="spec-box"><span>Жалпы ауданы</span><strong>${apt.area} м²</strong></div>
            <div class="spec-box"><span>Тұрушылар</span><strong>${apt.maxPeople}</strong></div>
            <div class="spec-box"><span>Арендодатель</span><strong>${apt.landlordName}</strong></div>
        </div>

        <div style="font-size: 13.5px; color: var(--ink-secondary);">${apt.description}</div>

        <div class="contact-row">
            <a href="https://wa.me/${apt.whatsapp}?text=Сәлеметсіз%20бе!%20«${encodeURIComponent(apt.title)}»%20пәтері%20бойынша%20хабарласып%20тұрмын." target="_blank" class="btn btn-wa">
                <i class="ph-fill ph-whatsapp-logo" style="font-size: 18px;"></i> WhatsApp (${apt.phone})
            </a>
            <a href="tel:${apt.phone.replace(/\s+/g, "")}" class="btn btn-dark" style="flex: 1;">
                <i class="ph ph-phone"></i> Қоңырау шалу (${apt.phone})
            </a>
        </div>
    `;

    openModal("detailModal");
}

function toggleFavorite(id) {
    if (favorites.includes(id)) {
        favorites = favorites.filter(x => x !== id);
        showToast("Ұнағандар тізімінен алынды.");
    } else {
        favorites.push(id);
        showToast("Ұнаған пәтерлерге қосылды.");
    }
    localStorage.setItem("qp_favorites", JSON.stringify(favorites));
    const badge = document.getElementById("favCountBadge");
    if (badge) badge.innerText = favorites.length;

    const page = document.body.dataset.page;
    if (page === "catalog") applyFilters();
    if (page === "favorites") {
        renderListingCards(apartments.filter(a => favorites.includes(a.id)), "favoritesGrid");
    }
}

function clearViewedHistory() {
    viewedHistory = [];
    localStorage.setItem("qp_viewed", JSON.stringify([]));
    location.reload();
}

function handleAddApartment(event) {
    event.preventDefault();
    const mkr = document.getElementById("newMicrodistrict").value.trim() || "Орталық";
    const rooms = parseInt(document.getElementById("newRooms").value, 10);
    const area = parseFloat(document.getElementById("newArea").value);

    const created = {
        id: Date.now(),
        dealType: document.getElementById("newDealType").value,
        city: document.getElementById("newCity").value,
        district: document.getElementById("newDistrict").value,
        microdistrict: mkr,
        title: document.getElementById("newTitle").value.trim(),
        address: document.getElementById("newAddress").value.trim(),
        price: parseFloat(document.getElementById("newPrice").value),
        rooms,
        area,
        maxPeople: document.getElementById("newMaxPeople").value.trim(),
        landlordName: currentUser.name,
        phone: CONTACT_PHONE,
        whatsapp: CONTACT_WHATSAPP,
        images: [
            document.getElementById("newImage").value.trim(),
            photoSets[0][1],
            photoSets[0][2]
        ],
        description: document.getElementById("newDesc").value.trim()
    };

    apartments.unshift(created);
    localStorage.setItem("qp_apartments_v2", JSON.stringify(apartments));
    addNotification(`Жаңа хабарландыру қосылды: ${created.title} (${created.city}).`);
    window.location.href = "index.html";
}

function renderProfileView() {
    const box = document.getElementById("profileContent");
    if (!box) return;

    if (!currentUser) {
        box.innerHTML = `
            <div class="empty-box">
                <i class="ph ph-user-circle"></i>
                <h4>Жеке кабинетке кірмегенсіз</h4>
                <p style="font-size: 13.5px; color: var(--ink-muted); margin: 6px 0 16px;">
                    Рөл таңдау және деректерді сақтау үшін аты-жөніңіз бен телефоныңызды енгізіңіз.
                </p>
                <button type="button" class="btn btn-dark" onclick="openAuthModal()">Кіру / Тіркелу</button>
            </div>
        `;
        return;
    }

    const roleLabel = currentUser.role === "landlord" ? "Арендодатель" : "Арендатор / Сатып алушы";

    box.innerHTML = `
        <div class="surface-card" style="max-width: 700px; margin: 0 auto;">
            <div class="surface-head">
                <h3>Жеке кабинет</h3>
                <button type="button" class="btn btn-light btn-sm" style="color: var(--danger-color);" onclick="logoutUser()">Шығу</button>
            </div>
            <div class="surface-body">
                <div style="display: flex; align-items: center; gap: 14px; margin-bottom: 18px;">
                    <div style="width: 52px; height: 52px; border-radius: 50%; background: var(--brand-dark); color: #FFFFFF; display: grid; place-items: center; font-weight: 700; font-size: 20px;">
                        ${currentUser.name.charAt(0).toUpperCase()}
                    </div>
                    <div>
                        <h3 style="font-size: 18px;">${currentUser.name}</h3>
                        <span style="font-size: 12.5px; color: var(--ink-secondary);">${roleLabel}</span>
                    </div>
                </div>

                <div class="specs-table" style="grid-template-columns: repeat(2, 1fr);">
                    <div class="spec-box"><span>Рөлі</span><strong>${roleLabel}</strong></div>
                    <div class="spec-box"><span>Телефон нөмірі</span><strong>${currentUser.phone}</strong></div>
                    <div class="spec-box"><span>Ұнаған пәтерлер</span><strong>${favorites.length}</strong></div>
                    <div class="spec-box"><span>Қаралған пәтерлер</span><strong>${viewedHistory.length}</strong></div>
                </div>

                <div style="display: flex; gap: 10px; flex-wrap: wrap;">
                    <button type="button" class="btn btn-light" onclick="openCityModal()">Қала мен ауданды өзгерту</button>
                    ${currentUser.role === "landlord" ? `
                        <a href="add-apartment.html" class="btn btn-accent">Жаңа пәтер қосу</a>
                    ` : ""}
                </div>
            </div>
        </div>
    `;
}

function addNotification(text) {
    const now = new Date();
    const time = `${String(now.getHours()).padStart(2, "0")}:${String(now.getMinutes()).padStart(2, "0")}`;
    notifications.unshift({ text, time });
    localStorage.setItem("qp_notifs_v2", JSON.stringify(notifications));
    renderNotifications();
    const dot = document.getElementById("notifDot");
    if (dot) dot.classList.add("visible");
}

function renderNotifications() {
    const list = document.getElementById("notifList");
    if (!list) return;

    if (!notifications.length) {
        list.innerHTML = `<div style="padding: 18px; text-align: center; font-size: 12.5px; color: var(--ink-muted);">Хабарламалар жоқ</div>`;
        return;
    }

    list.innerHTML = notifications.map(n => `
        <div class="notif-row">
            <i class="ph ph-bell" style="font-size: 16px; color: var(--brand-accent); margin-top: 2px;"></i>
            <div>
                <span>${n.text}</span>
                <span class="notif-time">${n.time}</span>
            </div>
        </div>
    `).join("");
}

function toggleNotifDropdown() {
    const panel = document.getElementById("notifPanel");
    if (!panel) return;
    panel.classList.toggle("open");
    if (panel.classList.contains("open")) {
        const dot = document.getElementById("notifDot");
        if (dot) dot.classList.remove("visible");
    }
}

function clearNotifications() {
    notifications = [];
    localStorage.setItem("qp_notifs_v2", JSON.stringify([]));
    renderNotifications();
}

function showToast(msg) {
    const stack = document.getElementById("toastContainer");
    if (!stack) return;
    const el = document.createElement("div");
    el.className = "toast-msg";
    el.innerText = msg;
    stack.appendChild(el);
    setTimeout(() => el.remove(), 3000);
}

function openModal(id) {
    const el = document.getElementById(id);
    if (el) el.classList.add("open");
}

function closeModal(id) {
    const el = document.getElementById(id);
    if (el) el.classList.remove("open");
}
