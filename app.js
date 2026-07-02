/* ==========================================================================
   ZAFFRAN - PREMIUM INDIAN RESTAURANT MENU LOGIC (VANILLA JS)
   ========================================================================== */

// 1. Menu Dataset
const MENU_DATA = [
    // STARTERS & SHORBA
    {
        id: "starter_paneer_tikka",
        name: "Paneer Tikka Angara",
        description: "Plump cubes of fresh cottage cheese marinated in high-grade Kashmiri red chili paste, hung curd, and stone-ground spices, clay-oven roasted to perfection.",
        price: 390,
        image: "images/paneer_tikka.png",
        category: "starters",
        dietType: "veg",
        chefSpecial: true,
        rating: 4.8,
        reviewsCount: 142,
        prepTime: "20 min",
        calories: 340,
        ingredients: ["Paneer", "Bell Peppers", "Kashmiri Chili", "Hung Curd", "Mustard Oil", "Garam Masala"],
        customizable: true
    },
    {
        id: "starter_murgh_malai",
        name: "Murgh Malai Tikka",
        description: "Boneless chicken chunks marinated in cream cheese, green cardamom, and fresh coriander root, slow-baked in the tandoor till meltingly tender.",
        price: 450,
        image: "https://images.unsplash.com/photo-1601050690597-df056fb4ce78?q=80&w=800&auto=format&fit=crop",
        category: "starters",
        dietType: "non-veg",
        chefSpecial: false,
        rating: 4.7,
        reviewsCount: 95,
        prepTime: "22 min",
        calories: 420,
        ingredients: ["Chicken Boneless", "Amul Cream", "Cream Cheese", "Green Cardamom", "White Pepper"],
        customizable: true
    },
    {
        id: "starter_beetroot_galouti",
        name: "Beetroot Galouti Kebab",
        description: "Melt-in-mouth pan-seared beetroot patties infused with rose water, mace, and royal saffron, served on a mini ghee-toasted paratha.",
        price: 360,
        image: "https://images.unsplash.com/photo-1599487488170-d11ec9c172f0?q=80&w=800&auto=format&fit=crop",
        category: "starters",
        dietType: "veg",
        chefSpecial: true,
        rating: 4.9,
        reviewsCount: 78,
        prepTime: "18 min",
        calories: 280,
        ingredients: ["Beetroot", "Cashew Paste", "Mace", "Saffron", "Rose Water", "Ghee"],
        customizable: false
    },
    {
        id: "starter_lamb_seekh",
        name: "Mughlai Lamb Seekh Kebab",
        description: "Skewered minced lamb spiced with fresh mint, green chilies, and a royal spice blend, roasted in the tandoor.",
        price: 490,
        image: "https://images.unsplash.com/photo-1529193591184-b1d58069ecdd?q=80&w=800&auto=format&fit=crop",
        category: "starters",
        dietType: "non-veg",
        chefSpecial: false,
        rating: 4.8,
        reviewsCount: 165,
        prepTime: "20 min",
        calories: 460,
        ingredients: ["Minced Lamb", "Raw Papaya Paste", "Mint", "Garlic", "Garam Masala"],
        customizable: true
    },

    // ROYAL BIRYANIS
    {
        id: "biryani_mutton",
        name: "Royal Zaffrani Mutton Biryani",
        description: "Our signature delicacy. Fragrant long-grain Basmati rice and tender baby mutton shoulder dum-cooked overnight in a brass pot with pure Kashmiri saffron, milk, and ghee.",
        price: 680,
        image: "images/zaffrani_biryani.png",
        category: "biryani",
        dietType: "non-veg",
        chefSpecial: true,
        rating: 4.95,
        reviewsCount: 384,
        prepTime: "35 min",
        calories: 820,
        ingredients: ["Mutton Shoulder", "Basmati Rice", "Kashmiri Saffron", "Ghee", "Kewra Water", "Fried Onions", "Cardamom"],
        customizable: true
    },
    {
        id: "biryani_jackfruit",
        name: "Dum Pukht Jackfruit Biryani",
        description: "A vegetarian masterpiece. Tender raw jackfruit (Kathal) marinated in a spicy yogurt mixture, layered with saffron rice, mint, and slow-cooked in sealed clay pots.",
        price: 520,
        image: "https://images.unsplash.com/photo-1563379091339-03b21ab4a4f8?q=80&w=800&auto=format&fit=crop",
        category: "biryani",
        dietType: "veg",
        chefSpecial: true,
        rating: 4.8,
        reviewsCount: 192,
        prepTime: "30 min",
        calories: 620,
        ingredients: ["Raw Jackfruit", "Basmati Rice", "Saffron", "Yogurt", "Mint", "Rose Water", "Cardamom"],
        customizable: true
    },
    {
        id: "biryani_chicken",
        name: "Lucknowi Dum Murgh Biryani",
        description: "Traditional Awadhi style. Saffron rice layered with marinated chicken, cardamoms, and caramelized onions, steamed under sealed wheat dough.",
        price: 590,
        image: "https://images.unsplash.com/photo-1633945274405-b6c8069047b0?q=80&w=800&auto=format&fit=crop",
        category: "biryani",
        dietType: "non-veg",
        chefSpecial: false,
        rating: 4.85,
        reviewsCount: 228,
        prepTime: "30 min",
        calories: 740,
        ingredients: ["Chicken Bone-in", "Basmati Rice", "Mace", "Cardamom", "Rose Water", "Ghee"],
        customizable: true
    },

    // REGAL CURRIES
    {
        id: "curry_paneer",
        name: "Paneer Butter Masala Angara",
        description: "Charcoal-smoked cottage cheese cubes drowned in a smooth, velvety cashew and vine-ripened tomato gravy, enriched with butter and dried fenugreek leaves.",
        price: 420,
        image: "https://images.unsplash.com/photo-1631452180519-c014fe946bc7?q=80&w=800&auto=format&fit=crop",
        category: "curries",
        dietType: "veg",
        chefSpecial: false,
        rating: 4.7,
        reviewsCount: 185,
        prepTime: "20 min",
        calories: 510,
        ingredients: ["Paneer", "Tomatoes", "Cashew Paste", "Butter", "Kasturi Methi", "Fresh Cream"],
        customizable: true
    },
    {
        id: "curry_nihari",
        name: "Nalli Nihari Shahi",
        description: "A royal recipe. Mutton shanks slow-roasted with marrow, cooked in a rich, velvety wheat flour flour-thickened gravy spiced with fennel and dry ginger.",
        price: 690,
        image: "https://images.unsplash.com/photo-1544025162-d76694265947?q=80&w=800&auto=format&fit=crop",
        category: "curries",
        dietType: "non-veg",
        chefSpecial: true,
        rating: 4.9,
        reviewsCount: 154,
        prepTime: "35 min",
        calories: 890,
        ingredients: ["Lamb Shanks", "Nihari Spice Blend", "Fennel", "Dry Ginger", "Wheat Flour", "Ghee"],
        customizable: true
    },
    {
        id: "curry_dal_makhani",
        name: "Zaffran Overnight Dal Makhani",
        description: "Black lentils and kidney beans slow-cooked on live charcoal ember for 24 hours, finished with butter, cream, and a splash of smoky single malt extraction.",
        price: 380,
        image: "https://images.unsplash.com/photo-1546833999-b9f581a1996d?q=80&w=800&auto=format&fit=crop",
        category: "curries",
        dietType: "veg",
        chefSpecial: false,
        rating: 4.85,
        reviewsCount: 260,
        prepTime: "20 min",
        calories: 440,
        ingredients: ["Black Lentils", "Kidney Beans", "Cream", "White Butter", "Smoked Garlic", "Kasturi Methi"],
        customizable: false
    },

    // BREADS & RICE
    {
        id: "bread_garlic_naan",
        name: "Butter Garlic Naan",
        description: "Fine leavened flour bread baked in clay tandoor, topped with roasted garlic flakes and brushed generously with salted butter.",
        price: 90,
        image: "https://images.unsplash.com/photo-1601050690597-df056fb4ce78?q=80&w=800&auto=format&fit=crop",
        category: "breads",
        dietType: "veg",
        chefSpecial: false,
        rating: 4.75,
        reviewsCount: 520,
        prepTime: "10 min",
        calories: 220,
        ingredients: ["Refined Flour", "Yogurt", "Garlic", "Butter"],
        customizable: false
    },
    {
        id: "bread_laccha",
        name: "Laccha Paratha Pudina",
        description: "Multi-layered flaky whole wheat bread baked in the clay tandoor, topped with dried mint leaves and butter.",
        price: 85,
        image: "https://images.unsplash.com/photo-1565557623262-b51c2513a641?q=80&w=800&auto=format&fit=crop",
        category: "breads",
        dietType: "veg",
        chefSpecial: false,
        rating: 4.6,
        reviewsCount: 110,
        prepTime: "10 min",
        calories: 190,
        ingredients: ["Whole Wheat Flour", "Butter", "Mint Powder"],
        customizable: false
    },

    // SWEET DELIGHTS
    {
        id: "dessert_shahi_tukda",
        name: "Kashmiri Shahi Tukda",
        description: "Crispy ghee-fried bread triangles soaked in wild honey and cardamom syrup, topped with rich simmered milk Rabdi and flakes of pistachio and silver leaf.",
        price: 280,
        image: "images/shahi_tukda.png",
        category: "desserts",
        dietType: "veg",
        chefSpecial: true,
        rating: 4.9,
        reviewsCount: 178,
        prepTime: "15 min",
        calories: 480,
        ingredients: ["Artisanal Bread", "Desi Ghee", "Condensed Milk", "Honey", "Pistachios", "Edible Silver"],
        customizable: false
    },
    {
        id: "dessert_kulfi",
        name: "Kesar Pista Matka Kulfi",
        description: "Traditional slow-reduced frozen milk ice cream flavored with saffron, pistachios, and green cardamom, set in individual clay pots (matkas).",
        price: 220,
        image: "https://images.unsplash.com/photo-1572490122747-3968b75cc699?q=80&w=800&auto=format&fit=crop",
        category: "desserts",
        dietType: "veg",
        chefSpecial: false,
        rating: 4.8,
        reviewsCount: 94,
        prepTime: "12 min",
        calories: 320,
        ingredients: ["Whole Milk", "Kashmiri Saffron", "Pistachios", "Cardamom"],
        customizable: false
    },

    // NECTAR & ELIXIRS
    {
        id: "drink_mango_lassi",
        name: "Royal Mango Lassi Elixir",
        description: "Velvety whipped Alphonso mango pulp and premium yogurt, scented with cardamom and saffron strands, served chilled in a traditional terracotta cup.",
        price: 180,
        image: "images/mango_lassi.png",
        category: "drinks",
        dietType: "veg",
        chefSpecial: true,
        rating: 4.85,
        reviewsCount: 138,
        prepTime: "10 min",
        calories: 250,
        ingredients: ["Alphonso Mango", "Thick Curd", "Kewra Water", "Saffron", "Cardamom"],
        customizable: false
    },
    {
        id: "drink_old_fashioned",
        name: "Smoked Cardamom Old Fashioned",
        description: "A non-alcoholic aromatic wood-smoked mocktail featuring orange peel bitters, cardamom cordial, and sparkling spring water.",
        price: 240,
        image: "https://images.unsplash.com/photo-1514362545857-3bc16c4c7d1b?q=80&w=800&auto=format&fit=crop",
        category: "drinks",
        dietType: "veg",
        chefSpecial: false,
        rating: 4.7,
        reviewsCount: 72,
        prepTime: "8 min",
        calories: 120,
        ingredients: ["Cardamom Syrup", "Orange Bitters (Non-alc)", "Wood Smoke", "Sparkling Water"],
        customizable: false
    }
];

// 2. Global State Variables
let cart = [];
let currentCategory = "all";
let currentDietFilter = "all"; // 'all', 'veg', 'non-veg'
let isChefSpecialOnly = false;
let searchQuery = "";
let selectedCustomizedItem = null; // Stores item current in Detail Modal

// 3. Elements Selectors
const menuGrid = document.getElementById("menuGrid");
const resultsCount = document.getElementById("resultsCount");
const emptyState = document.getElementById("emptyState");
const searchInput = document.getElementById("menuSearchInput");
const clearSearchBtn = document.getElementById("clearSearchBtn");
const resetFiltersBtn = document.getElementById("resetFiltersBtn");
const categoryTabs = document.querySelectorAll(".category-tab");

// Dietary filter buttons
const dietAllBtn = document.getElementById("dietAllBtn");
const dietVegBtn = document.getElementById("dietVegBtn");
const dietNonVegBtn = document.getElementById("dietNonVegBtn");
const dietChefSpecialBtn = document.getElementById("dietChefSpecialBtn");

// Cart Elements
const cartToggleBtn = document.getElementById("cartToggleBtn");
const closeCartBtn = document.getElementById("closeCartBtn");
const cartOverlay = document.getElementById("cartOverlay");
const cartSidebar = document.getElementById("cartSidebar");
const cartItemsContainer = document.getElementById("cartItemsContainer");
const cartEmptyState = document.getElementById("cartEmptyState");
const cartFooter = document.getElementById("cartFooter");
const cartBadgeCount = document.getElementById("cartBadgeCount");
const cartStartOrderingBtn = document.getElementById("cartStartOrderingBtn");

// Calculations
const cartSubtotal = document.getElementById("cartSubtotal");
const cartGST = document.getElementById("cartGST");
const cartServiceCharge = document.getElementById("cartServiceCharge");
const cartTotal = document.getElementById("cartTotal");
const checkoutBtn = document.getElementById("checkoutBtn");

// Modal Elements
const itemDetailModalOverlay = document.getElementById("itemDetailModalOverlay");
const modalCloseBtn = document.getElementById("modalCloseBtn");
const modalContentGrid = document.getElementById("modalContentGrid");

// Success elements
const successOverlay = document.getElementById("successOverlay");
const successOrderId = document.getElementById("successOrderId");
const btnSuccessClose = document.getElementById("btnSuccessClose");
const btnExploreMenu = document.getElementById("btnExploreMenu");
const btnSignatureSpotlight = document.getElementById("btnSignatureSpotlight");

// ==========================================================================
// CORE FUNCTIONS
// ==========================================================================

// Initial Setup & Event Listeners
document.addEventListener("DOMContentLoaded", () => {
    // Load Cart from localStorage
    loadCartFromStorage();
    renderMenu();
    updateCartUI();

    // Attach Event Listeners
    setupMenuListeners();
    setupCartListeners();
    setupModalListeners();
});

// Load & Save Storage functions
function saveCartToStorage() {
    localStorage.setItem("zaffran_cart", JSON.stringify(cart));
}

function loadCartFromStorage() {
    const saved = localStorage.getItem("zaffran_cart");
    if (saved) {
        try {
            cart = JSON.parse(saved);
        } catch (e) {
            cart = [];
        }
    }
}

// 4. Setup Menu Listeners
function setupMenuListeners() {
    // Search Listener
    searchInput.addEventListener("input", (e) => {
        searchQuery = e.target.value.toLowerCase().trim();
        clearSearchBtn.style.display = searchQuery.length > 0 ? "block" : "none";
        renderMenu();
    });

    // Clear Search Input
    clearSearchBtn.addEventListener("click", () => {
        searchInput.value = "";
        searchQuery = "";
        clearSearchBtn.style.display = "none";
        searchInput.focus();
        renderMenu();
    });

    // Category Selector Tabs
    categoryTabs.forEach(tab => {
        tab.addEventListener("click", () => {
            categoryTabs.forEach(t => t.classList.remove("active"));
            tab.classList.add("active");
            currentCategory = tab.dataset.category;
            renderMenu();
        });
    });

    // Dietary Filter Buttons
    dietAllBtn.addEventListener("click", () => {
        setActiveDietBtn(dietAllBtn);
        currentDietFilter = "all";
        isChefSpecialOnly = false;
        renderMenu();
    });

    dietVegBtn.addEventListener("click", () => {
        setActiveDietBtn(dietVegBtn);
        currentDietFilter = "veg";
        isChefSpecialOnly = false;
        renderMenu();
    });

    dietNonVegBtn.addEventListener("click", () => {
        setActiveDietBtn(dietNonVegBtn);
        currentDietFilter = "non-veg";
        isChefSpecialOnly = false;
        renderMenu();
    });

    dietChefSpecialBtn.addEventListener("click", () => {
        setActiveDietBtn(dietChefSpecialBtn);
        isChefSpecialOnly = true;
        renderMenu();
    });

    // Reset filters button from empty state
    resetFiltersBtn.addEventListener("click", resetAllFilters);

    // Hero buttons
    if (btnSignatureSpotlight) {
        btnSignatureSpotlight.addEventListener("click", () => {
            setActiveDietBtn(dietChefSpecialBtn);
            isChefSpecialOnly = true;
            currentCategory = "all";
            categoryTabs.forEach(t => t.classList.remove("active"));
            document.querySelector('.category-tab[data-category="all"]').classList.add("active");
            renderMenu();
            document.getElementById("menu-section").scrollIntoView({ behavior: "smooth" });
        });
    }
}

function setActiveDietBtn(activeBtn) {
    [dietAllBtn, dietVegBtn, dietNonVegBtn, dietChefSpecialBtn].forEach(btn => {
        btn.classList.remove("active");
    });
    activeBtn.classList.add("active");
}

function resetAllFilters() {
    searchInput.value = "";
    searchQuery = "";
    clearSearchBtn.style.display = "none";
    currentCategory = "all";
    currentDietFilter = "all";
    isChefSpecialOnly = false;

    // Reset Active Tabs
    categoryTabs.forEach(t => t.classList.remove("active"));
    document.querySelector('.category-tab[data-category="all"]').classList.add("active");
    setActiveDietBtn(dietAllBtn);
    renderMenu();
}

// 5. Setup Cart Listeners
function setupCartListeners() {
    cartToggleBtn.addEventListener("click", () => toggleCartSidebar(true));
    closeCartBtn.addEventListener("click", () => toggleCartSidebar(false));
    cartOverlay.addEventListener("click", () => toggleCartSidebar(false));
    cartStartOrderingBtn.addEventListener("click", () => {
        toggleCartSidebar(false);
        document.getElementById("menu-section").scrollIntoView({ behavior: "smooth" });
    });

    // Checkout operation
    checkoutBtn.addEventListener("click", handleCheckout);
    btnSuccessClose.addEventListener("click", () => {
        successOverlay.classList.remove("active");
    });
}

function toggleCartSidebar(open) {
    if (open) {
        cartSidebar.classList.add("active");
        cartOverlay.classList.add("active");
        document.body.style.overflow = "hidden"; // Prevent background scroll
    } else {
        cartSidebar.classList.remove("active");
        cartOverlay.classList.remove("active");
        document.body.style.overflow = ""; // Re-enable background scroll
    }
}

// 6. Setup Modal Listeners
function setupModalListeners() {
    modalCloseBtn.addEventListener("click", closeModal);
    itemDetailModalOverlay.addEventListener("click", (e) => {
        if (e.target === itemDetailModalOverlay) {
            closeModal();
        }
    });

    // Close on Escape Key
    document.addEventListener("keydown", (e) => {
        if (e.key === "Escape") {
            closeModal();
            toggleCartSidebar(false);
        }
    });
}

function closeModal() {
    itemDetailModalOverlay.classList.remove("active");
    selectedCustomizedItem = null;
    document.body.style.overflow = "";
}

// ==========================================================================
// RENDER & FILTER MENU CARDS
// ==========================================================================
function renderMenu() {
    // 1. Filter elements
    let filteredItems = MENU_DATA.filter(item => {
        // Category Check
        if (currentCategory !== "all" && item.category !== currentCategory) {
            return false;
        }

        // Diet Type Check
        if (currentDietFilter !== "all" && item.dietType !== currentDietFilter) {
            return false;
        }

        // Chef's Special Check
        if (isChefSpecialOnly && !item.chefSpecial) {
            return false;
        }

        // Search Query Check
        if (searchQuery) {
            const matchesName = item.name.toLowerCase().includes(searchQuery);
            const matchesDesc = item.description.toLowerCase().includes(searchQuery);
            const matchesTags = item.ingredients.some(ing => ing.toLowerCase().includes(searchQuery));
            if (!matchesName && !matchesDesc && !matchesTags) {
                return false;
            }
        }

        return true;
    });

    // 2. Clear grid
    menuGrid.innerHTML = "";

    // 3. Render items count
    const countText = filteredItems.length === 1 ? "1 exquisite dish found" : `${filteredItems.length} exquisite dishes found`;
    resultsCount.textContent = countText;

    if (filteredItems.length === 0) {
        emptyState.style.display = "block";
        menuGrid.style.display = "none";
    } else {
        emptyState.style.display = "none";
        menuGrid.style.display = "grid";

        // Generate Dish Cards
        filteredItems.forEach(item => {
            const card = createMenuCard(item);
            menuGrid.appendChild(card);
        });
    }
}

function createMenuCard(item) {
    const cardDiv = document.createElement("div");
    cardDiv.className = "menu-card";
    cardDiv.dataset.id = item.id;

    // Diet badge indicator (Veg / Non-veg)
    const dietBadgeClass = item.dietType === "veg" ? "veg-badge" : "nonveg-badge";
    const signatureTagHTML = item.chefSpecial ? `<span class="signature-tag"><i class="fa-solid fa-crown"></i> Chef's Signature</span>` : '';
    
    // Spice indicators
    let spiceIndicator = "🌶️";
    if (item.id.includes("angara") || item.id.includes("mutton") || item.id.includes("nihari")) {
        spiceIndicator = "🌶️🌶️";
    }
    if (item.id.includes("nihari")) {
        spiceIndicator = "🌶️🌶️🌶️";
    }

    cardDiv.innerHTML = `
        <div class="card-image-wrapper">
            <img src="${item.image}" alt="${item.name}" loading="lazy">
            <div class="card-overlay-tags">
                <span class="diet-type-indicator">
                    <span class="${dietBadgeClass}"></span>
                </span>
                ${signatureTagHTML}
            </div>
        </div>
        <div class="card-body">
            <div class="card-header-row">
                <h3 class="card-title">${item.name}</h3>
                <span class="card-price">₹${item.price}</span>
            </div>
            <p class="card-description">${item.description}</p>
            <div class="card-metadata">
                <span class="rating-badge"><i class="fa-solid fa-star"></i> ${item.rating} (${item.reviewsCount})</span>
                <span class="prep-time"><i class="fa-regular fa-clock"></i> ${item.prepTime}</span>
                <span class="spice-level">${spiceIndicator}</span>
            </div>
            <div class="card-action-row">
                <button class="add-to-cart-btn" data-id="${item.id}">
                    <i class="fa-solid fa-plus"></i> Add to Feast
                </button>
            </div>
        </div>
    `;

    // Event listener: Clicking Image or Title opens details modal
    const detailsTriggerElements = cardDiv.querySelectorAll(".card-image-wrapper, .card-title");
    detailsTriggerElements.forEach(el => {
        el.addEventListener("click", () => openItemDetailModal(item));
    });

    // Event listener: Add directly to cart
    const addBtn = cardDiv.querySelector(".add-to-cart-btn");
    addBtn.addEventListener("click", (e) => {
        e.stopPropagation();
        addToCart(item.id);
        animateCartBadge();
    });

    return cardDiv;
}

// ==========================================================================
// ITEM DETAIL MODAL FUNCTIONS
// ==========================================================================
function openItemDetailModal(item) {
    selectedCustomizedItem = {
        ...item,
        selectedSpice: "Medium", // default
        selectedAddons: []
    };

    const dietBadgeClass = item.dietType === "veg" ? "veg-badge" : "nonveg-badge";
    const tagHTML = item.chefSpecial ? `<span class="badge-gold"><i class="fa-solid fa-crown"></i> Chef's Specialty</span>` : '';

    // Generate Ingredients tags
    const ingredientsHTML = item.ingredients.map(ing => `<span class="ingredient-tag">${ing}</span>`).join("");

    // Custom addons options template
    let addonsHTML = "";
    if (item.category === "biryani") {
        addonsHTML = `
            <div class="modal-section">
                <h4 class="modal-section-title">Enhance your Biryani</h4>
                <div class="addon-options">
                    <label class="addon-checkbox">
                        <div>
                            <input type="checkbox" name="addon" value="Extra Saffron Raita" data-price="40">
                            <span>Extra Saffron Raita</span>
                        </div>
                        <span class="addon-price">+₹40</span>
                    </label>
                    <label class="addon-checkbox">
                        <div>
                            <input type="checkbox" name="addon" value="Double Masala Salan" data-price="50">
                            <span>Double Masala Salan</span>
                        </div>
                        <span class="addon-price">+₹50</span>
                    </label>
                </div>
            </div>
        `;
    } else if (item.category === "curries") {
        addonsHTML = `
            <div class="modal-section">
                <h4 class="modal-section-title">Addons</h4>
                <div class="addon-options">
                    <label class="addon-checkbox">
                        <div>
                            <input type="checkbox" name="addon" value="Extra Ghee Butter" data-price="30">
                            <span>Extra Ghee Butter</span>
                        </div>
                        <span class="addon-price">+₹30</span>
                    </label>
                </div>
            </div>
        `;
    }

    // Modal grid content creation
    modalContentGrid.innerHTML = `
        <div class="modal-image-panel">
            <img src="${item.image}" alt="${item.name}">
        </div>
        <div class="modal-info-panel">
            <div class="modal-dietary-header">
                <span class="${dietBadgeClass}"></span>
                ${tagHTML}
            </div>
            <h2 class="modal-item-name" id="modalItemName">${item.name}</h2>
            
            <div class="modal-meta-bar">
                <span class="rating-badge"><i class="fa-solid fa-star"></i> ${item.rating} (${item.reviewsCount} Reviews)</span>
                <span><i class="fa-regular fa-clock"></i> ${item.prepTime}</span>
                <span>🔥 ${item.calories} Kcal</span>
            </div>

            <p class="modal-description">${item.description}</p>

            <div class="modal-section">
                <h4 class="modal-section-title">Main Ingredients</h4>
                <div class="ingredients-list">
                    ${ingredientsHTML}
                </div>
            </div>

            ${item.customizable ? `
            <div class="modal-section">
                <h4 class="modal-section-title">Select Spice Level</h4>
                <div class="spice-selector-options" id="modalSpiceOptions">
                    <button type="button" class="spice-opt-btn" data-spice="Mild">Mild 🌶️</button>
                    <button type="button" class="spice-opt-btn active" data-spice="Medium">Medium 🌶️🌶️</button>
                    <button type="button" class="spice-opt-btn" data-spice="Royal Hot">Royal Hot 🌶️🌶️🌶️</button>
                </div>
            </div>
            ` : ''}

            ${addonsHTML}

            <div class="modal-footer-row">
                <div class="modal-price-display">
                    <span class="price-label">Price</span>
                    <span class="price-val" id="modalCalculatedPrice">₹${item.price}</span>
                </div>
                <button class="modal-add-btn" id="modalAddToCartBtn">
                    <i class="fa-solid fa-bowl-food"></i> Add to Feast
                </button>
            </div>
        </div>
    `;

    // Spice selection listener
    if (item.customizable) {
        const spiceBtns = modalContentGrid.querySelectorAll(".spice-opt-btn");
        spiceBtns.forEach(btn => {
            btn.addEventListener("click", () => {
                spiceBtns.forEach(b => b.classList.remove("active"));
                btn.classList.add("active");
                selectedCustomizedItem.selectedSpice = btn.dataset.spice;
            });
        });
    }

    // Addons checkbox listener to dynamically calculate price in real-time
    const addonCheckboxes = modalContentGrid.querySelectorAll("input[name='addon']");
    addonCheckboxes.forEach(cb => {
        cb.addEventListener("change", () => {
            updateModalCalculatedPrice();
        });
    });

    // Add to Cart from modal listener
    const modalAddBtn = modalContentGrid.querySelector("#modalAddToCartBtn");
    modalAddBtn.addEventListener("click", () => {
        // Collect checked addons
        const activeAddons = [];
        let extraCost = 0;
        addonCheckboxes.forEach(cb => {
            if (cb.checked) {
                const price = parseFloat(cb.dataset.price);
                activeAddons.push({
                    name: cb.value,
                    price: price
                });
                extraCost += price;
            }
        });

        selectedCustomizedItem.selectedAddons = activeAddons;
        selectedCustomizedItem.calculatedPrice = selectedCustomizedItem.price + extraCost;

        // Perform Add
        addCustomizedItemToCart(selectedCustomizedItem);
        animateCartBadge();
        closeModal();
    });

    // Display modal
    itemDetailModalOverlay.classList.add("active");
    document.body.style.overflow = "hidden";
}

function updateModalCalculatedPrice() {
    if (!selectedCustomizedItem) return;
    const priceDisplay = document.getElementById("modalCalculatedPrice");
    const checkboxElements = modalContentGrid.querySelectorAll("input[name='addon']:checked");
    let extraCost = 0;
    checkboxElements.forEach(cb => {
        extraCost += parseFloat(cb.dataset.price);
    });
    const finalPrice = selectedCustomizedItem.price + extraCost;
    priceDisplay.textContent = `₹${finalPrice}`;
}

// ==========================================================================
// CART OPERATIONS & CALCULATIONS
// ==========================================================================
function addToCart(itemId, quantity = 1) {
    const item = MENU_DATA.find(i => i.id === itemId);
    if (!item) return;

    // Check if this item (without customizations) already exists in cart
    const existing = cart.find(c => c.id === itemId && (!c.customs || c.customs.length === 0));

    if (existing) {
        existing.quantity += quantity;
    } else {
        cart.push({
            id: item.id,
            name: item.name,
            price: item.price,
            image: item.image,
            quantity: quantity,
            customs: [] // No special add-ons
        });
    }

    saveCartToStorage();
    updateCartUI();
}

function addCustomizedItemToCart(customItem) {
    // Generate a unique customization key or matching rule
    // We check if an identical item with same spice and addons exists
    const addonNames = customItem.selectedAddons.map(a => a.name).sort().join(",");
    
    const existing = cart.find(c => {
        if (c.id !== customItem.id) return false;
        if (c.spice !== customItem.selectedSpice) return false;
        const cAddonNames = c.customs ? c.customs.map(a => a.name).sort().join(",") : "";
        return addonNames === cAddonNames;
    });

    if (existing) {
        existing.quantity += 1;
    } else {
        cart.push({
            id: customItem.id,
            name: customItem.name,
            price: customItem.calculatedPrice || customItem.price,
            image: customItem.image,
            quantity: 1,
            spice: customItem.selectedSpice,
            customs: customItem.selectedAddons
        });
    }

    saveCartToStorage();
    updateCartUI();
}

function adjustCartItemQuantity(index, delta) {
    if (index < 0 || index >= cart.length) return;
    
    cart[index].quantity += delta;
    
    if (cart[index].quantity <= 0) {
        cart.splice(index, 1);
    }

    saveCartToStorage();
    updateCartUI();
}

function removeCartItem(index) {
    if (index < 0 || index >= cart.length) return;
    cart.splice(index, 1);
    
    saveCartToStorage();
    updateCartUI();
}

function updateCartUI() {
    // 1. Calculate quantities
    const totalQty = cart.reduce((sum, item) => sum + item.quantity, 0);
    cartBadgeCount.textContent = totalQty;

    // Toggle states
    if (cart.length === 0) {
        cartEmptyState.style.display = "flex";
        cartFooter.style.display = "none";
        cartItemsContainer.innerHTML = "";
    } else {
        cartEmptyState.style.display = "none";
        cartFooter.style.display = "block";

        // Populate Cart Items
        cartItemsContainer.innerHTML = "";
        cart.forEach((item, index) => {
            const itemElement = createCartItemElement(item, index);
            cartItemsContainer.appendChild(itemElement);
        });

        // 2. Perform Calculations
        const subtotal = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
        const gst = subtotal * 0.05; // 5% GST
        const serviceCharge = subtotal * 0.10; // 10% Service Charge
        const total = subtotal + gst + serviceCharge;

        // Render Values
        cartSubtotal.textContent = `₹${subtotal.toFixed(2)}`;
        cartGST.textContent = `₹${gst.toFixed(2)}`;
        cartServiceCharge.textContent = `₹${serviceCharge.toFixed(2)}`;
        cartTotal.textContent = `₹${total.toFixed(2)}`;
    }
}

function createCartItemElement(item, index) {
    const itemDiv = document.createElement("div");
    itemDiv.className = "cart-item";

    // Customs descriptions
    let customText = "";
    const customDetailsList = [];
    if (item.spice) {
        customDetailsList.push(`Spice: ${item.spice}`);
    }
    if (item.customs && item.customs.length > 0) {
        item.customs.forEach(addon => {
            customDetailsList.push(addon.name);
        });
    }

    if (customDetailsList.length > 0) {
        customText = `<p class="cart-item-customs">${customDetailsList.join(" | ")}</p>`;
    }

    itemDiv.innerHTML = `
        <img src="${item.image}" alt="${item.name}" class="cart-item-img">
        <div class="cart-item-details">
            <div class="cart-item-name-row">
                <div>
                    <h4 class="cart-item-name">${item.name}</h4>
                    ${customText}
                </div>
                <button class="delete-cart-item-btn" data-index="${index}" aria-label="Remove item">
                    <i class="fa-solid fa-trash-can"></i>
                </button>
            </div>
            <div class="cart-item-actions">
                <div class="quantity-controller">
                    <button class="qty-btn dec-btn" data-index="${index}"><i class="fa-solid fa-minus"></i></button>
                    <span class="qty-val">${item.quantity}</span>
                    <button class="qty-btn inc-btn" data-index="${index}"><i class="fa-solid fa-plus"></i></button>
                </div>
                <span class="cart-item-price">₹${(item.price * item.quantity).toFixed(2)}</span>
            </div>
        </div>
    `;

    // Event listeners
    itemDiv.querySelector(".dec-btn").addEventListener("click", () => adjustCartItemQuantity(index, -1));
    itemDiv.querySelector(".inc-btn").addEventListener("click", () => adjustCartItemQuantity(index, 1));
    itemDiv.querySelector(".delete-cart-item-btn").addEventListener("click", () => removeCartItem(index));

    return itemDiv;
}

function animateCartBadge() {
    cartBadgeCount.classList.remove("shake-animation");
    // Trigger reflow to restart animation
    void cartBadgeCount.offsetWidth;
    cartBadgeCount.classList.add("shake-animation");
}

// ==========================================================================
// CHECKOUT & PLACE ORDER
// ==========================================================================
function handleCheckout() {
    if (cart.length === 0) return;

    // Generate random Order ID
    const randomNum = Math.floor(10000 + Math.random() * 90000);
    successOrderId.textContent = `ZF-${randomNum}`;

    // Close Sidebar
    toggleCartSidebar(false);

    // Empty Cart
    cart = [];
    saveCartToStorage();
    updateCartUI();

    // Trigger Success Overlay
    successOverlay.classList.add("active");
}
