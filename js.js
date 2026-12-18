// ===== ELEMENTS =====
const languageSwitcher = document.querySelector(".language-switcher");
const languageBtn = document.getElementById("languageBtn");
const languageOptions = document.querySelectorAll(".language-option");
const toast = document.getElementById("toast");

const menuToggle = document.getElementById("menuToggle");
const navbar = document.getElementById("navbar");

const cartBtn = document.getElementById("cartBtn");
const bagDropdown = document.getElementById("bagDropdown");
const cartItems = document.getElementById("cartItems");
const cartEmpty = document.getElementById("cartEmpty");
const cartTotal = document.getElementById("cartTotal");
const cartCountElement = document.getElementById("cartCount");
const checkoutBtn = document.getElementById("checkoutBtn");

// ===== DATA =====
let cart = [];
let currentLanguage = localStorage.getItem("lang") || "en";

const productNames = {
    "Classic Espresso": { en: "Classic Espresso", hy: "Դասական էսպրեսո" },
    "Vanilla Latte": { en: "Vanilla Latte", hy: "Վանիլային լատտե" },
    "Caramel Macchiato": { en: "Caramel Macchiato", hy: "Կարամելային մակիատո" },
    "Cold Brew": { en: "Cold Brew", hy: "Քոլդ բրյու" }
};

// ===== LANGUAGE =====
function setLanguage(lang) {
    currentLanguage = lang;
    localStorage.setItem("lang", lang);
    document.documentElement.lang = lang;

    document.querySelectorAll("[data-en]").forEach(el => {
        const text = el.dataset[lang];
        if (text) el.innerHTML = text;
    });

    languageBtn.innerHTML = lang === "en"
        ? '🇬🇧 EN <span>⌄</span>'
        : '🇦🇲 HY <span>⌄</span>';

    renderCart();
}

languageBtn.addEventListener("click", event => {
    event.stopPropagation();
    languageSwitcher.classList.toggle("open");
});

languageOptions.forEach(option => {
    option.addEventListener("click", () => {
        setLanguage(option.dataset.language);
        languageSwitcher.classList.remove("open");
    });
});

// ===== MOBILE MENU =====
if (menuToggle && navbar) {
    menuToggle.addEventListener("click", () => {
        navbar.classList.toggle("active");
    });

    document.querySelectorAll(".navbar a").forEach(link => {
        link.addEventListener("click", () => {
            navbar.classList.remove("active");
        });
    });
}

// ===== BAG OPEN / CLOSE =====
cartBtn.addEventListener("click", event => {
    event.stopPropagation();
    bagDropdown.classList.toggle("active");
});

bagDropdown.addEventListener("click", event => {
    event.stopPropagation();
});

document.addEventListener("click", () => {
    bagDropdown.classList.remove("active");
    languageSwitcher.classList.remove("open");
});

// ===== ADD PRODUCTS =====
document.querySelectorAll(".add-btn").forEach(button => {
    button.addEventListener("click", () => {
        const name = button.dataset.product;
        const price = Number(button.dataset.price);

        if (!name || !Number.isFinite(price)) return;

        const existing = cart.find(item => item.name === name);

        if (existing) {
            existing.quantity++;
        } else {
            cart.push({ name, price, quantity: 1 });
        }

        renderCart();

        const translatedName = productNames[name]?.[currentLanguage] || name;

        toast.textContent = currentLanguage === "en"
            ? translatedName + " added to your bag!"
            : translatedName + " ավելացվեց զամբյուղում։";

        toast.classList.add("show");
        setTimeout(() => toast.classList.remove("show"), 2500);
    });
});

// ===== DISPLAY BAG =====
function renderCart() {
    cartItems.innerHTML = "";

    const totalQuantity = cart.reduce((sum, item) => sum + item.quantity, 0);
    const totalPrice = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);

    cartCountElement.textContent = totalQuantity;
    cartTotal.textContent = totalPrice.toLocaleString("en-US") + " ֏";

    cartEmpty.style.display = cart.length === 0 ? "block" : "none";
    cartItems.style.display = cart.length === 0 ? "none" : "block";
    checkoutBtn.disabled = cart.length === 0;

    cart.forEach(item => {
        const itemElement = document.createElement("div");
        itemElement.className = "cart-item";

        const details = document.createElement("div");

        const name = document.createElement("h4");
        name.textContent = productNames[item.name]?.[currentLanguage] || item.name;

        const price = document.createElement("div");
        price.className = "cart-item-price";
        price.textContent = (item.price * item.quantity).toLocaleString("en-US") + " ֏";

        const controls = document.createElement("div");
        controls.className = "cart-item-controls";

        const minus = document.createElement("button");
        minus.textContent = "−";
        const quantity = document.createElement("span");
        quantity.textContent = item.quantity;
        const plus = document.createElement("button");
        plus.textContent = "+";

        minus.addEventListener("click", () => {
            item.quantity--;
            if (item.quantity <= 0) {
                cart = cart.filter(product => product !== item);
            }
            renderCart();
        });

        plus.addEventListener("click", () => {
            item.quantity++;
            renderCart();
        });

        controls.append(minus, quantity, plus);

        const remove = document.createElement("button");
        remove.className = "remove-item";
        remove.textContent = currentLanguage === "en" ? "Remove" : "Հեռացնել";
        remove.addEventListener("click", () => {
            cart = cart.filter(product => product !== item);
            renderCart();
        });

        details.append(name, price, controls, remove);
        itemElement.appendChild(details);
        cartItems.appendChild(itemElement);
    });
}

// ===== ORDER BUTTON =====
checkoutBtn.addEventListener("click", () => {
    if (cart.length === 0) return;

    alert(
        currentLanguage === "en"
            ? "Your total is " + cartTotal.textContent
            : "Ընդհանուր գումարը՝ " + cartTotal.textContent
    );
});

// ===== INITIALIZE =====
setLanguage(currentLanguage);