(() => {
    "use strict";

    const CART_STORAGE_KEY = "autoparts_uz_cart_v1";
    const WHATSAPP_PHONE = "998901234567";

    const CATEGORY_LABELS = {
        Dvigatel: "Dvigatel",
        Tormoz: "Tormoz tizimi",
        Elektr: "Elektr tizimi",
        Filtr: "Filtrlar",
        Moy: "Moy va suyuqliklar",
        Kuzov: "Kuzov va yoritish",
        Yurish: "Yurish qismi"
    };

    const MODEL_LABELS = {
        Cobalt: "Chevrolet Cobalt",
        Gentra: "Chevrolet Gentra / Lacetti",
        Spark: "Chevrolet Spark",
        Damas: "Chevrolet Damas / Labo",
        Malibu: "Chevrolet Malibu / Tracker",
        KiaHyundai: "Kia / Hyundai"
    };

    const PRODUCTS = [
        {
            id: "oil-filter-gm",
            name: "Moy filtri GM Original",
            oem: "OEM 96879797",
            category: "Filtr",
            brand: "GM Original",
            models: ["Cobalt", "Gentra", "Spark"],
            compatText: "Cobalt, Gentra, Spark (1.2–1.5L)",
            price: 85000,
            stock: "Sotuvda bor",
            lowStock: false,
            warranty: "6 oy kafolat",
            popularRank: 1,
            illustration: "oil-filter",
            shortDesc: "Dvigatel moyini mayda zarrachalardan tozalovchi asl filtr.",
            fullDesc: "Yuqori bosimga chidamli korpus va ko‘p qatlamli filtr qog‘ozi dvigatelning sovuq ishga tushishida ham barqaror moy oqimini ta’minlaydi."
        },
        {
            id: "brake-pads-hiq",
            name: "Old tormoz kolodkalari",
            oem: "OEM 96952179",
            category: "Tormoz",
            brand: "Sangsin Hi-Q",
            models: ["Cobalt", "Gentra"],
            compatText: "Chevrolet Cobalt, Gentra, Lacetti",
            price: 320000,
            stock: "Sotuvda bor",
            lowStock: false,
            warranty: "6 oy kafolat",
            popularRank: 2,
            illustration: "brake-pad",
            shortDesc: "Shovqinsiz ishlovchi yarim keramik old tormoz kolodkalari to‘plami.",
            fullDesc: "Tormoz diskini yemirmaydi, yuqori haroratda samaradorligini yo‘qotmaydi va shahar hamda trassa sharoitida bir tekis tormozlanish beradi."
        },
        {
            id: "generator-valeo",
            name: "Avtomobil generatori 100A",
            oem: "OEM 25183022",
            category: "Dvigatel",
            brand: "Valeo",
            models: ["Gentra", "Cobalt"],
            compatText: "Chevrolet Gentra, Lacetti, Cobalt",
            price: 1250000,
            stock: "Sotuvda bor",
            lowStock: false,
            warranty: "12 oy kafolat",
            popularRank: 3,
            illustration: "generator",
            shortDesc: "100 amperli kuchlanish regulyatorli to‘liq yig‘ilgan generator.",
            fullDesc: "Konditsioner va qo‘shimcha elektr jihozlari yoqilgan paytda ham akkumulyatorni barqaror zaryadlash uchun mo‘ljallangan."
        },
        {
            id: "battery-delkor",
            name: "Akkumulyator 12V 60Ah",
            oem: "DLK-56030",
            category: "Elektr",
            brand: "Delkor",
            models: ["Cobalt", "Gentra", "Spark", "KiaHyundai"],
            compatText: "Cobalt, Gentra, Spark, Kia, Hyundai",
            price: 850000,
            stock: "Sotuvda bor",
            lowStock: false,
            warranty: "12 oy kafolat",
            popularRank: 4,
            illustration: "battery",
            shortDesc: "Xizmat ko‘rsatishni talab qilmaydigan kalsiy texnologiyali akkumulyator.",
            fullDesc: "550A sovuq ishga tushirish toki qishki ob-havoda ham dvigatelni oson o‘t oldirishga yordam beradi."
        },
        {
            id: "motor-oil-castrol",
            name: "Motor moyi 5W-40 (4 litr)",
            oem: "CST-5W40-4L",
            category: "Moy",
            brand: "Castrol",
            models: ["Cobalt", "Gentra", "Spark", "Damas", "Malibu", "KiaHyundai"],
            compatText: "Barcha benzinli yengil avtomobillar",
            price: 450000,
            stock: "Sotuvda bor",
            lowStock: false,
            warranty: "Sertifikatlangan",
            popularRank: 5,
            illustration: "motor-oil",
            shortDesc: "To‘liq sintetik 5W-40 dvigatel moyi, API SN/CF standarti.",
            fullDesc: "Dvigatel qismlarida himoya qatlami hosil qilib, ishqalanishni kamaytiradi va moy almashtirish oralig‘ida xususiyatini saqlaydi."
        },
        {
            id: "led-headlight-depo",
            name: "Old LED fara (o‘ng / chap)",
            oem: "OEM 42407121",
            category: "Kuzov",
            brand: "Depo",
            models: ["Cobalt", "Malibu"],
            compatText: "Chevrolet Cobalt, Malibu",
            price: 650000,
            stock: "Cheklangan",
            lowStock: true,
            warranty: "6 oy kafolat",
            popularRank: 6,
            illustration: "headlight",
            shortDesc: "Aniq yorug‘lik chegarasiga ega mustahkam polikarbonat fara.",
            fullDesc: "Namlik va changdan himoyalangan korpus, zavod mahkamlash nuqtalariga to‘liq mos keladi."
        },
        {
            id: "spark-plugs-ngk",
            name: "Iridium shamlar to‘plami (4 dona)",
            oem: "NGK-IFR6E11",
            category: "Elektr",
            brand: "NGK",
            models: ["Cobalt", "Gentra", "Malibu", "KiaHyundai"],
            compatText: "Cobalt, Gentra, Malibu, Kia, Hyundai",
            price: 290000,
            stock: "Sotuvda bor",
            lowStock: false,
            warranty: "6 oy kafolat",
            popularRank: 7,
            illustration: "spark-plug",
            shortDesc: "Yoqilg‘i yonishini yaxshilovchi uzoq xizmat muddatli shamlar.",
            fullDesc: "Gaz (metan/propan) va benzin tizimida barqaror uchqun beradi hamda yonilg‘i sarfini me’yorida ushlab turadi."
        },
        {
            id: "shock-absorber-kyb",
            name: "Old gazli amortizator",
            oem: "KYB-339784",
            category: "Yurish",
            brand: "KYB",
            models: ["Gentra", "Malibu"],
            compatText: "Chevrolet Gentra, Lacetti, Malibu",
            price: 540000,
            stock: "Sotuvda bor",
            lowStock: false,
            warranty: "12 oy kafolat",
            popularRank: 8,
            illustration: "shock-absorber",
            shortDesc: "Yo‘l notekisliklarini yumshoq qabul qiluvchi ikki quvurli amortizator.",
            fullDesc: "Burilishlarda kuzov chayqalishini kamaytiradi va avtomobil boshqaruvini barqarorlashtiradi."
        },
        {
            id: "air-filter-mann",
            name: "Havo filtri",
            oem: "MANN-C24022",
            category: "Filtr",
            brand: "Mann-Filter",
            models: ["Damas", "Spark"],
            compatText: "Chevrolet Damas, Labo, Spark",
            price: 95000,
            stock: "Sotuvda bor",
            lowStock: false,
            warranty: "6 oy kafolat",
            popularRank: 9,
            illustration: "air-filter",
            shortDesc: "Changli yo‘llar uchun yuqori sig‘imli dvigatel havo filtri.",
            fullDesc: "Dvigatel silindrlariga toza havo kirishini ta’minlab, yonilg‘i aralashmasi samaradorligini oshiradi."
        },
        {
            id: "timing-belt-gates",
            name: "GRM tishli remeni to‘plami",
            oem: "GTS-K015603",
            category: "Dvigatel",
            brand: "Gates",
            models: ["Gentra", "Damas", "Spark"],
            compatText: "Chevrolet Gentra, Damas, Spark",
            price: 390000,
            stock: "Cheklangan",
            lowStock: true,
            warranty: "12 oy kafolat",
            popularRank: 10,
            illustration: "timing-belt",
            shortDesc: "Roliklari bilan birga to‘liq GRM tasma to‘plami.",
            fullDesc: "Mustahkamlangan shisha tolali kord yuqori aylanishlarda cho‘zilishning oldini oladi."
        }
    ];

    const state = {
        search: "",
        category: "all",
        model: "all",
        sort: "popular",
        cart: loadCart()
    };

    const el = {
        searchInput: document.getElementById("searchInput"),
        searchClear: document.getElementById("searchClear"),
        categoryList: document.getElementById("categoryList"),
        modelFilter: document.getElementById("modelFilter"),
        sortSelect: document.getElementById("sortSelect"),
        resetFiltersBtn: document.getElementById("resetFiltersBtn"),
        emptyResetBtn: document.getElementById("emptyResetBtn"),
        resultsSummary: document.getElementById("resultsSummary"),
        productGrid: document.getElementById("productGrid"),
        emptyState: document.getElementById("emptyState"),
        quickFinderForm: document.getElementById("quickFinderForm"),
        finderModel: document.getElementById("finderModel"),
        finderCategory: document.getElementById("finderCategory"),
        cartCount: document.getElementById("cartCount"),
        cartOpenBtn: document.getElementById("cartOpenBtn"),
        cartCloseBtn: document.getElementById("cartCloseBtn"),
        cartBackdrop: document.getElementById("cartBackdrop"),
        cartDrawer: document.getElementById("cartDrawer"),
        cartEmpty: document.getElementById("cartEmpty"),
        cartItems: document.getElementById("cartItems"),
        checkoutForm: document.getElementById("checkoutForm"),
        deliveryRegion: document.getElementById("deliveryRegion"),
        subtotalPrice: document.getElementById("subtotalPrice"),
        deliveryPrice: document.getElementById("deliveryPrice"),
        totalPrice: document.getElementById("totalPrice"),
        orderName: document.getElementById("orderName"),
        orderPhone: document.getElementById("orderPhone"),
        orderNameError: document.getElementById("orderNameError"),
        orderPhoneError: document.getElementById("orderPhoneError"),
        orderStatus: document.getElementById("orderStatus"),
        orderWhatsAppBtn: document.getElementById("orderWhatsAppBtn"),
        productModalBackdrop: document.getElementById("productModalBackdrop"),
        modalCloseBtn: document.getElementById("modalCloseBtn"),
        modalTitle: document.getElementById("modalTitle"),
        modalBody: document.getElementById("modalBody"),
        menuToggleBtn: document.getElementById("menuToggleBtn"),
        menuCloseBtn: document.getElementById("menuCloseBtn"),
        mobileNavBackdrop: document.getElementById("mobileNavBackdrop"),
        mobileNavDrawer: document.getElementById("mobileNavDrawer"),
        callbackForm: document.getElementById("callbackForm"),
        cbName: document.getElementById("cbName"),
        cbPhone: document.getElementById("cbPhone"),
        cbNote: document.getElementById("cbNote"),
        cbNameError: document.getElementById("cbNameError"),
        cbPhoneError: document.getElementById("cbPhoneError"),
        cbNoteError: document.getElementById("cbNoteError"),
        cbStatus: document.getElementById("cbStatus"),
        toast: document.getElementById("toast"),
        toastText: document.getElementById("toastText")
    };

    let toastTimer = null;

    function loadCart() {
        try {
            const raw = localStorage.getItem(CART_STORAGE_KEY);
            if (!raw) return [];
            const parsed = JSON.parse(raw);
            if (!Array.isArray(parsed)) return [];
            return parsed.filter(
                (item) =>
                    item &&
                    typeof item.id === "string" &&
                    typeof item.qty === "number" &&
                    item.qty > 0 &&
                    PRODUCTS.some((p) => p.id === item.id)
            );
        } catch {
            return [];
        }
    }

    function saveCart() {
        try {
            localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(state.cart));
        } catch {
            // Xotira cheklangan holatda jim davom etish
        }
    }

    function formatPrice(value) {
        return Number(value).toString().replace(/\B(?=(\d{3})+(?!\d))/g, " ") + " so‘m";
    }

    function escapeHtml(str) {
        return String(str)
            .replace(/&/g, "&amp;")
            .replace(/</g, "&lt;")
            .replace(/>/g, "&gt;")
            .replace(/"/g, "&quot;")
            .replace(/'/g, "&#39;");
    }

    function renderIllustration(type) {
        const diagrams = {
            "oil-filter": `
                <svg class="product-media-svg" viewBox="0 0 160 110" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                    <rect x="46" y="22" width="68" height="68" rx="8" fill="#ffffff"></rect>
                    <rect x="54" y="14" width="52" height="8" rx="2" fill="#e5e7eb"></rect>
                    <ellipse cx="80" cy="14" rx="16" ry="2.5"></ellipse>
                    <line x1="46" y1="36" x2="114" y2="36" stroke="#d92d20"></line>
                    <line x1="46" y1="74" x2="114" y2="74" stroke="#9ca3af"></line>
                    <path d="M62 46v18M74 46v18M86 46v18M98 46v18" stroke="#6b7280"></path>
                </svg>`,
            "brake-pad": `
                <svg class="product-media-svg" viewBox="0 0 160 110" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                    <circle cx="62" cy="56" r="36" fill="#ffffff"></circle>
                    <circle cx="62" cy="56" r="14" fill="#e5e7eb"></circle>
                    <circle cx="62" cy="56" r="5"></circle>
                    <path d="M88 26c18 6 28 24 24 44l-18-4c2-12-4-23-14-27l8-13z" fill="#fee2e2" stroke="#d92d20"></path>
                    <rect x="108" y="34" width="22" height="36" rx="4" fill="#ffffff"></rect>
                </svg>`,
            "generator": `
                <svg class="product-media-svg" viewBox="0 0 160 110" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                    <circle cx="76" cy="55" r="32" fill="#ffffff"></circle>
                    <circle cx="76" cy="55" r="18" stroke="#6b7280"></circle>
                    <circle cx="76" cy="55" r="6" fill="#d92d20" stroke="#d92d20"></circle>
                    <path d="M76 23v14M76 73v14M44 55h14M94 55h14M53 32l10 10M89 68l10 10M99 32L89 42M63 68L53 78" stroke="#9ca3af"></path>
                    <rect x="110" y="43" width="16" height="24" rx="3" fill="#e5e7eb"></rect>
                </svg>`,
            "battery": `
                <svg class="product-media-svg" viewBox="0 0 160 110" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                    <rect x="30" y="30" width="100" height="58" rx="6" fill="#ffffff"></rect>
                    <rect x="42" y="21" width="14" height="9" rx="2" fill="#d92d20" stroke="#d92d20"></rect>
                    <rect x="104" y="21" width="14" height="9" rx="2" fill="#e5e7eb"></rect>
                    <line x1="30" y1="42" x2="130" y2="42"></line>
                    <path d="M84 52l-10 14h10l-4 14 12-16H82l2-12z" fill="#fee2e2" stroke="#d92d20"></path>
                    <path d="M46 58h8M50 54v8M106 58h8" stroke="#4b5563"></path>
                </svg>`,
            "motor-oil": `
                <svg class="product-media-svg" viewBox="0 0 160 110" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                    <path d="M54 24h26l24 18v48a6 6 0 0 1-6 6H54a6 6 0 0 1-6-6V30a6 6 0 0 1 6-6z" fill="#ffffff"></path>
                    <rect x="58" y="14" width="18" height="10" rx="2" fill="#d92d20" stroke="#d92d20"></rect>
                    <path d="M82 36v14h14" stroke="#9ca3af"></path>
                    <rect x="56" y="54" width="38" height="28" rx="3" fill="#fef2f2" stroke="#d92d20"></rect>
                    <path d="M75 60c4 5 6 8 6 11a6 6 0 1 1-12 0c0-3 2-6 6-11z" fill="#d92d20" stroke="none"></path>
                </svg>`,
            "headlight": `
                <svg class="product-media-svg" viewBox="0 0 160 110" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                    <path d="M34 62c0-20 18-34 42-34h40c10 0 16 6 16 14v24c0 10-8 16-18 16H56c-14 0-22-8-22-20z" fill="#ffffff"></path>
                    <circle cx="68" cy="56" r="16" fill="#fef2f2" stroke="#d92d20"></circle>
                    <circle cx="68" cy="56" r="7"></circle>
                    <circle cx="104" cy="52" r="10" fill="#e5e7eb"></circle>
                    <path d="M44 74h72" stroke="#9ca3af"></path>
                </svg>`,
            "spark-plug": `
                <svg class="product-media-svg" viewBox="0 0 160 110" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                    <rect x="74" y="14" width="12" height="10" rx="2" fill="#e5e7eb"></rect>
                    <rect x="68" y="24" width="24" height="26" rx="3" fill="#ffffff"></rect>
                    <line x1="68" y1="32" x2="92" y2="32" stroke="#d92d20"></line>
                    <line x1="68" y1="40" x2="92" y2="40" stroke="#d92d20"></line>
                    <rect x="62" y="50" width="36" height="14" rx="2" fill="#e5e7eb"></rect>
                    <rect x="70" y="64" width="20" height="20" fill="#ffffff"></rect>
                    <path d="M70 70h20M70 76h20" stroke="#6b7280"></path>
                    <path d="M80 84v10M74 96h12v-6"></path>
                </svg>`,
            "shock-absorber": `
                <svg class="product-media-svg" viewBox="0 0 160 110" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                    <circle cx="80" cy="18" r="6" fill="#e5e7eb"></circle>
                    <line x1="80" y1="24" x2="80" y2="52"></line>
                    <path d="M62 28l36 6-36 6 36 6-36 6 36 6" stroke="#d92d20"></path>
                    <rect x="70" y="52" width="20" height="36" rx="3" fill="#ffffff"></rect>
                    <circle cx="80" cy="94" r="6" fill="#e5e7eb"></circle>
                </svg>`,
            "air-filter": `
                <svg class="product-media-svg" viewBox="0 0 160 110" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                    <rect x="30" y="26" width="100" height="58" rx="6" fill="#ffffff"></rect>
                    <rect x="38" y="34" width="84" height="42" rx="3" fill="#fef2f2" stroke="#d92d20"></rect>
                    <path d="M48 34v42M58 34v42M68 34v42M78 34v42M88 34v42M98 34v42M108 34v42" stroke="#9ca3af"></path>
                </svg>`,
            "timing-belt": `
                <svg class="product-media-svg" viewBox="0 0 160 110" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                    <path d="M42 40a18 18 0 0 1 18-18h40a18 18 0 0 1 18 18v30a18 18 0 0 1-18 18H60a18 18 0 0 1-18-18V40z" fill="#ffffff"></path>
                    <circle cx="60" cy="55" r="16" fill="#e5e7eb"></circle>
                    <circle cx="60" cy="55" r="5" fill="#d92d20" stroke="#d92d20"></circle>
                    <circle cx="102" cy="55" r="12" fill="#e5e7eb"></circle>
                    <circle cx="102" cy="55" r="4"></circle>
                </svg>`
        };
        return diagrams[type] || diagrams["oil-filter"];
    }

    function getFilteredProducts() {
        const query = state.search.trim().toLowerCase();

        const filtered = PRODUCTS.filter((product) => {
            if (state.category !== "all" && product.category !== state.category) {
                return false;
            }
            if (state.model !== "all" && !product.models.includes(state.model)) {
                return false;
            }
            if (query) {
                const haystack = [
                    product.name,
                    product.oem,
                    product.brand,
                    product.compatText,
                    product.shortDesc,
                    CATEGORY_LABELS[product.category] || product.category
                ]
                    .join(" ")
                    .toLowerCase();
                if (!haystack.includes(query)) {
                    return false;
                }
            }
            return true;
        });

        filtered.sort((a, b) => {
            if (state.sort === "price-asc") return a.price - b.price;
            if (state.sort === "price-desc") return b.price - a.price;
            if (state.sort === "name-asc") return a.name.localeCompare(b.name, "uz");
            return a.popularRank - b.popularRank;
        });

        return filtered;
    }

    function renderProducts() {
        const items = getFilteredProducts();
        const hasActiveFilter =
            state.search.trim() !== "" ||
            state.category !== "all" ||
            state.model !== "all" ||
            state.sort !== "popular";

        el.resetFiltersBtn.hidden = !hasActiveFilter;
        el.resultsSummary.innerHTML = `Jami <strong>${items.length}</strong> ta mahsulot ko‘rsatilmoqda`;

        if (items.length === 0) {
            el.productGrid.innerHTML = "";
            el.emptyState.hidden = false;
            return;
        }

        el.emptyState.hidden = true;
        el.productGrid.innerHTML = items
            .map(
                (product) => `
                <article class="product-card">
                    <div class="product-media" data-detail-id="${escapeHtml(product.id)}" tabindex="0" role="button" aria-label="${escapeHtml(product.name)} haqida batafsil">
                        <div class="product-badge-row">
                            <span class="badge badge-brand">${escapeHtml(product.brand)}</span>
                            <span class="badge ${product.lowStock ? "badge-low" : "badge-stock"}">${escapeHtml(product.stock)}</span>
                        </div>
                        ${renderIllustration(product.illustration)}
                        <span class="product-oem">${escapeHtml(product.oem)}</span>
                    </div>
                    <div class="product-body">
                        <div class="product-cat">${escapeHtml(CATEGORY_LABELS[product.category] || product.category)}</div>
                        <h3 class="product-title" data-detail-id="${escapeHtml(product.id)}">${escapeHtml(product.name)}</h3>
                        <p class="product-desc">${escapeHtml(product.shortDesc)}</p>
                        <div class="product-compat">Mosligi: ${escapeHtml(product.compatText)}</div>
                        <div class="product-footer">
                            <div class="product-price-row">
                                <span class="product-price">${formatPrice(product.price)}</span>
                                <span class="product-warranty">${escapeHtml(product.warranty)}</span>
                            </div>
                            <div class="product-actions">
                                <button type="button" class="btn btn-dark" data-add-id="${escapeHtml(product.id)}">
                                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                                        <circle cx="9" cy="21" r="1"></circle>
                                        <circle cx="20" cy="21" r="1"></circle>
                                        <path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6"></path>
                                    </svg>
                                    Savatga qo‘shish
                                </button>
                                <button type="button" class="btn-detail" data-detail-id="${escapeHtml(product.id)}">
                                    Batafsil
                                </button>
                            </div>
                        </div>
                    </div>
                </article>
            `
            )
            .join("");
    }

    function syncCategoryButtons() {
        const buttons = el.categoryList.querySelectorAll(".category-btn");
        buttons.forEach((btn) => {
            const active = btn.dataset.category === state.category;
            btn.classList.toggle("active", active);
            btn.setAttribute("aria-pressed", active ? "true" : "false");
        });
    }

    function resetFilters() {
        state.search = "";
        state.category = "all";
        state.model = "all";
        state.sort = "popular";

        el.searchInput.value = "";
        el.searchClear.classList.remove("visible");
        el.modelFilter.value = "all";
        el.sortSelect.value = "popular";
        el.finderModel.value = "all";
        el.finderCategory.value = "all";

        syncCategoryButtons();
        renderProducts();
    }

    function addToCart(productId, quantity = 1) {
        const product = PRODUCTS.find((p) => p.id === productId);
        if (!product) return;

        clearStatus(el.orderStatus);
        const existing = state.cart.find((item) => item.id === productId);
        if (existing) {
            existing.qty += quantity;
        } else {
            state.cart.push({ id: productId, qty: quantity });
        }

        saveCart();
        renderCart();
        showToast(`${product.name} savatga qo‘shildi`);
    }

    function updateCartQuantity(productId, delta) {
        const item = state.cart.find((entry) => entry.id === productId);
        if (!item) return;
        item.qty += delta;
        if (item.qty <= 0) {
            state.cart = state.cart.filter((entry) => entry.id !== productId);
        }
        saveCart();
        renderCart();
    }

    function removeFromCart(productId) {
        state.cart = state.cart.filter((entry) => entry.id !== productId);
        saveCart();
        renderCart();
    }

    function calculateDeliveryFee(subtotal) {
        const region = el.deliveryRegion.value;
        if (subtotal === 0 || region === "pickup") return 0;
        if (region === "namangan-city") {
            return subtotal >= 500000 ? 0 : 20000;
        }
        if (region === "namangan-region") return 30000;
        return 45000;
    }

    function renderCart() {
        const totalItems = state.cart.reduce((sum, entry) => sum + entry.qty, 0);
        el.cartCount.textContent = String(totalItems);

        if (state.cart.length === 0) {
            el.cartEmpty.hidden = false;
            el.cartItems.innerHTML = "";
            el.checkoutForm.hidden = true;
            el.subtotalPrice.textContent = formatPrice(0);
            el.deliveryPrice.textContent = formatPrice(0);
            el.totalPrice.textContent = formatPrice(0);
            return;
        }

        el.cartEmpty.hidden = true;
        el.checkoutForm.hidden = false;

        let subtotal = 0;
        el.cartItems.innerHTML = state.cart
            .map((entry) => {
                const product = PRODUCTS.find((p) => p.id === entry.id);
                if (!product) return "";
                const lineTotal = product.price * entry.qty;
                subtotal += lineTotal;

                return `
                    <div class="cart-item">
                        <div class="cart-item-top">
                            <div>
                                <div class="cart-item-title">${escapeHtml(product.name)}</div>
                                <div class="cart-item-oem">${escapeHtml(product.oem)} • ${formatPrice(product.price)}</div>
                            </div>
                            <button type="button" class="remove-btn" data-remove-id="${escapeHtml(product.id)}" aria-label="${escapeHtml(product.name)}ni o‘chirish">
                                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                                    <polyline points="3 6 5 6 21 6"></polyline>
                                    <path d="M19 6l-1 14a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2L5 6"></path>
                                    <path d="M10 11v6M14 11v6"></path>
                                    <path d="M9 6V4a1 1 0 0 1 1-1h4a1 1 0 0 1 1 1v2"></path>
                                </svg>
                            </button>
                        </div>
                        <div class="cart-item-bottom">
                            <div class="qty-control">
                                <button type="button" class="qty-btn" data-qty-id="${escapeHtml(product.id)}" data-delta="-1" aria-label="Miqdorni kamaytirish">-</button>
                                <span class="qty-val">${entry.qty}</span>
                                <button type="button" class="qty-btn" data-qty-id="${escapeHtml(product.id)}" data-delta="1" aria-label="Miqdorni oshirish">+</button>
                            </div>
                            <strong>${formatPrice(lineTotal)}</strong>
                        </div>
                    </div>
                `;
            })
            .join("");

        const delivery = calculateDeliveryFee(subtotal);
        const total = subtotal + delivery;

        el.subtotalPrice.textContent = formatPrice(subtotal);
        el.deliveryPrice.textContent = delivery === 0 ? "Bepul" : formatPrice(delivery);
        el.totalPrice.textContent = formatPrice(total);
    }

    function openCart() {
        el.cartDrawer.classList.add("open");
        el.cartBackdrop.classList.add("open");
        el.cartDrawer.setAttribute("aria-hidden", "false");
        document.body.classList.add("no-scroll");
    }

    function closeCart() {
        el.cartDrawer.classList.remove("open");
        el.cartBackdrop.classList.remove("open");
        el.cartDrawer.setAttribute("aria-hidden", "true");
        syncBodyScroll();
    }

    function openMobileMenu() {
        el.mobileNavDrawer.classList.add("open");
        el.mobileNavBackdrop.classList.add("open");
        el.mobileNavDrawer.setAttribute("aria-hidden", "false");
        el.menuToggleBtn.setAttribute("aria-expanded", "true");
        document.body.classList.add("no-scroll");
    }

    function closeMobileMenu() {
        el.mobileNavDrawer.classList.remove("open");
        el.mobileNavBackdrop.classList.remove("open");
        el.mobileNavDrawer.setAttribute("aria-hidden", "true");
        el.menuToggleBtn.setAttribute("aria-expanded", "false");
        syncBodyScroll();
    }

    function openProductModal(productId) {
        const product = PRODUCTS.find((p) => p.id === productId);
        if (!product) return;

        el.modalTitle.textContent = product.name;
        el.modalBody.innerHTML = `
            <div class="modal-preview">
                ${renderIllustration(product.illustration)}
            </div>
            <div>
                <div class="product-cat">${escapeHtml(CATEGORY_LABELS[product.category] || product.category)}</div>
                <p class="product-desc">${escapeHtml(product.fullDesc)}</p>
                <div class="spec-list">
                    <div class="spec-item">
                        <span>Artikul (OEM):</span>
                        <strong>${escapeHtml(product.oem)}</strong>
                    </div>
                    <div class="spec-item">
                        <span>Ishlab chiqaruvchi:</span>
                        <strong>${escapeHtml(product.brand)}</strong>
                    </div>
                    <div class="spec-item">
                        <span>Mos avtomobillar:</span>
                        <strong>${escapeHtml(product.compatText)}</strong>
                    </div>
                    <div class="spec-item">
                        <span>Mavjudligi:</span>
                        <strong>${escapeHtml(product.stock)}</strong>
                    </div>
                    <div class="spec-item">
                        <span>Kafolat muddati:</span>
                        <strong>${escapeHtml(product.warranty)}</strong>
                    </div>
                </div>
                <div class="product-price-row">
                    <span class="product-price">${formatPrice(product.price)}</span>
                </div>
                <button type="button" class="btn btn-primary" id="modalAddBtn" style="width: 100%;">
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                        <circle cx="9" cy="21" r="1"></circle>
                        <circle cx="20" cy="21" r="1"></circle>
                        <path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6"></path>
                    </svg>
                    Savatga qo‘shish
                </button>
            </div>
        `;

        document.getElementById("modalAddBtn").addEventListener("click", () => {
            addToCart(product.id, 1);
            closeProductModal();
        });

        el.productModalBackdrop.classList.add("open");
        el.productModalBackdrop.setAttribute("aria-hidden", "false");
        document.body.classList.add("no-scroll");
    }

    function closeProductModal() {
        el.productModalBackdrop.classList.remove("open");
        el.productModalBackdrop.setAttribute("aria-hidden", "true");
        syncBodyScroll();
    }

    function syncBodyScroll() {
        const anyOpen =
            el.cartDrawer.classList.contains("open") ||
            el.mobileNavDrawer.classList.contains("open") ||
            el.productModalBackdrop.classList.contains("open");
        document.body.classList.toggle("no-scroll", anyOpen);
    }

    function showToast(message) {
        el.toastText.textContent = message;
        el.toast.classList.add("visible");
        clearTimeout(toastTimer);
        toastTimer = setTimeout(() => {
            el.toast.classList.remove("visible");
        }, 2800);
    }

    function isValidUzPhone(rawPhone) {
        const digits = rawPhone.replace(/\D/g, "");
        return digits.length === 9 || (digits.length === 12 && digits.startsWith("998"));
    }

    function clearStatus(statusEl) {
        statusEl.textContent = "";
        statusEl.className = "form-status";
    }

    function bindEvents() {
        el.searchInput.addEventListener("input", () => {
            state.search = el.searchInput.value;
            el.searchClear.classList.toggle("visible", state.search.length > 0);
            renderProducts();
        });

        el.searchClear.addEventListener("click", () => {
            state.search = "";
            el.searchInput.value = "";
            el.searchClear.classList.remove("visible");
            el.searchInput.focus();
            renderProducts();
        });

        el.categoryList.addEventListener("click", (event) => {
            const btn = event.target.closest(".category-btn");
            if (!btn) return;
            state.category = btn.dataset.category;
            syncCategoryButtons();
            renderProducts();
        });

        el.modelFilter.addEventListener("change", () => {
            state.model = el.modelFilter.value;
            renderProducts();
        });

        el.sortSelect.addEventListener("change", () => {
            state.sort = el.sortSelect.value;
            renderProducts();
        });

        el.resetFiltersBtn.addEventListener("click", resetFilters);
        el.emptyResetBtn.addEventListener("click", resetFilters);

        el.quickFinderForm.addEventListener("submit", (event) => {
            event.preventDefault();
            state.model = el.finderModel.value;
            state.category = el.finderCategory.value;
            el.modelFilter.value = state.model;
            syncCategoryButtons();
            renderProducts();
            document.getElementById("products").scrollIntoView({ behavior: "smooth" });
        });

        el.productGrid.addEventListener("click", (event) => {
            const addBtn = event.target.closest("[data-add-id]");
            if (addBtn) {
                addToCart(addBtn.dataset.addId, 1);
                return;
            }
            const detailTrigger = event.target.closest("[data-detail-id]");
            if (detailTrigger) {
                openProductModal(detailTrigger.dataset.detailId);
            }
        });

        el.productGrid.addEventListener("keydown", (event) => {
            if (event.key === "Enter" || event.key === " ") {
                const mediaTrigger = event.target.closest(".product-media[data-detail-id]");
                if (mediaTrigger) {
                    event.preventDefault();
                    openProductModal(mediaTrigger.dataset.detailId);
                }
            }
        });

        el.cartOpenBtn.addEventListener("click", openCart);
        el.cartCloseBtn.addEventListener("click", closeCart);
        el.cartBackdrop.addEventListener("click", closeCart);

        el.cartItems.addEventListener("click", (event) => {
            const qtyBtn = event.target.closest("[data-qty-id]");
            if (qtyBtn) {
                updateCartQuantity(qtyBtn.dataset.qtyId, Number(qtyBtn.dataset.delta));
                return;
            }
            const removeBtn = event.target.closest("[data-remove-id]");
            if (removeBtn) {
                removeFromCart(removeBtn.dataset.removeId);
            }
        });

        el.deliveryRegion.addEventListener("change", renderCart);

        el.checkoutForm.addEventListener("submit", (event) => {
            event.preventDefault();
            el.orderNameError.textContent = "";
            el.orderPhoneError.textContent = "";
            clearStatus(el.orderStatus);

            const name = el.orderName.value.trim();
            const phone = el.orderPhone.value.trim();
            let valid = true;

            if (name.length < 2) {
                el.orderNameError.textContent = "Iltimos, ismingizni kiriting.";
                valid = false;
            }
            if (!isValidUzPhone(phone)) {
                el.orderPhoneError.textContent = "Telefon raqamini to‘g‘ri kiriting (masalan: +998 90 123 45 67).";
                valid = false;
            }
            if (state.cart.length === 0 || !valid) return;

            const orderNumber = Math.floor(10000 + Math.random() * 90000);
            const totalText = el.totalPrice.textContent;

            state.cart = [];
            saveCart();
            el.checkoutForm.reset();
            renderCart();

            showToast(`Buyurtma #${orderNumber} qabul qilindi!`);
            el.orderStatus.textContent = `Rahmat, ${name}! Buyurtma #${orderNumber} (${totalText}) qabul qilindi. Operatorimiz tez orada bog‘lanadi.`;
            el.orderStatus.className = "form-status success";
        });

        el.orderWhatsAppBtn.addEventListener("click", () => {
            if (state.cart.length === 0) return;

            let subtotal = 0;
            const lines = state.cart.map((entry) => {
                const product = PRODUCTS.find((p) => p.id === entry.id);
                if (!product) return "";
                const sum = product.price * entry.qty;
                subtotal += sum;
                return `- ${product.name} (${product.oem}) x ${entry.qty} = ${formatPrice(sum)}`;
            });

            const delivery = calculateDeliveryFee(subtotal);
            const regionLabel = el.deliveryRegion.options[el.deliveryRegion.selectedIndex].text;
            const message = [
                "Assalomu alaykum! AutoParts Uz do‘konidan buyurtma:",
                "",
                ...lines,
                "",
                `Hudud: ${regionLabel}`,
                `Yetkazib berish: ${delivery === 0 ? "Bepul" : formatPrice(delivery)}`,
                `Jami to‘lov: ${formatPrice(subtotal + delivery)}`
            ].join("\n");

            const url = `https://wa.me/${WHATSAPP_PHONE}?text=${encodeURIComponent(message)}`;
            window.open(url, "_blank", "noopener,noreferrer");
        });

        el.modalCloseBtn.addEventListener("click", closeProductModal);
        el.productModalBackdrop.addEventListener("click", (event) => {
            if (event.target === el.productModalBackdrop) {
                closeProductModal();
            }
        });

        el.menuToggleBtn.addEventListener("click", openMobileMenu);
        el.menuCloseBtn.addEventListener("click", closeMobileMenu);
        el.mobileNavBackdrop.addEventListener("click", closeMobileMenu);
        el.mobileNavDrawer.querySelectorAll(".mobile-nav-link").forEach((link) => {
            link.addEventListener("click", closeMobileMenu);
        });

        el.callbackForm.addEventListener("submit", (event) => {
            event.preventDefault();
            el.cbNameError.textContent = "";
            el.cbPhoneError.textContent = "";
            el.cbNoteError.textContent = "";
            clearStatus(el.cbStatus);

            const name = el.cbName.value.trim();
            const phone = el.cbPhone.value.trim();
            const note = el.cbNote.value.trim();
            let valid = true;

            if (name.length < 2) {
                el.cbNameError.textContent = "Ismingizni kamida 2 ta harf bilan kiriting.";
                valid = false;
            }
            if (!isValidUzPhone(phone)) {
                el.cbPhoneError.textContent = "O‘zbekiston telefon raqamini to‘g‘ri kiriting (+998 ...).";
                valid = false;
            }
            if (note.length < 4) {
                el.cbNoteError.textContent = "Avtomobil rusumi yoki kerakli qism nomini yozing.";
                valid = false;
            }

            if (!valid) return;

            el.callbackForm.reset();
            el.cbStatus.textContent = `So‘rovingiz qabul qilindi, ${name}. Mutaxassisimiz 15 daqiqa ichida ${phone} raqamiga qo‘ng‘iroq qiladi.`;
            el.cbStatus.className = "form-status success";
            showToast("So‘rovingiz muvaffaqiyatli yuborildi");
        });

        document.addEventListener("keydown", (event) => {
            if (event.key !== "Escape") return;
            if (el.productModalBackdrop.classList.contains("open")) {
                closeProductModal();
            }
            if (el.cartDrawer.classList.contains("open")) {
                closeCart();
            }
            if (el.mobileNavDrawer.classList.contains("open")) {
                closeMobileMenu();
            }
        });
    }

    function init() {
        renderProducts();
        renderCart();
        bindEvents();
    }

    init();
})();
