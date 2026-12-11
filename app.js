/* =========================================
   HOOR COLLECTION - APP.JS
   ========================================= */

"use strict";

// ================= تنظیمات =================

var TOROBPAY_URL = "https://torobpay.com/pay/00287566";

var STORAGE_KEYS = {
    cart: "hoor_cart",
    favorites: "hoor_favorites",
    user: "hoor_user",
    orders: "hoor_orders"
};

// ================= محصولات =================

var products = [
    {
        id: "1",
        name: "کت آهویی",
        category: "هودی و کت",
        price: 4980000,
        img: "kat-ahooi-1.jpg",
        stock: 3,
        description: "فری سایز تا ۴۴"
    },
    {
        id: "2",
        name: "کت کابوی",
        category: "هودی و کت",
        price: 5100000,
        img: "kat-cowboy-1.jpg",
        stock: 3,
        description: "قد ۶۰"
    },
    {
        id: "3",
        name: "بافت",
        category: "بلوز",
        price: 3980000,
        img: "bafte-1.jpg",
        stock: 1,
        description: "قد ۵۶"
    },
    {
        id: "4",
        name: "دورس",
        category: "دورس",
        price: 3980000,
        img: "doores-1.jpg",
        stock: 1,
        description: ""
    },
    {
        id: "5",
        name: "تل پرادا",
        category: "اکسسوری",
        price: 480000,
        img: "telle-parada-1.jpg",
        stock: 11,
        description: "تزئین مو"
    }
];

var categories = [
    { name: "شلوار و دامن", icon: "cat-shlvar.png" },
    { name: "شال و روسری", icon: "cat-shal.png" },
    { name: "اکسسوری", icon: "cat-aksessory.png" },
    { name: "دورس", icon: "cat-doores.png" },
    { name: "هودی و کت", icon: "cat-hoody.png" },
    { name: "بلوز", icon: "cat-bloooz.png" }
];

// ================= وضعیت فروشگاه =================

var cart = loadStorage(STORAGE_KEYS.cart, []);
var favorites = loadStorage(STORAGE_KEYS.favorites, []);
var currentSlide = 0;
var sliderInterval = null;
var currentFilter = "all";

// ================= ابزارها =================

function loadStorage(key, fallback) {
    try {
        var value = localStorage.getItem(key);
        return value ? JSON.parse(value) : fallback;
    } catch (e) {
        return fallback;
    }
}

function saveStorage(key, value) {
    try {
        localStorage.setItem(key, JSON.stringify(value));
    } catch (e) {
        console.error("خطا در ذخیره اطلاعات:", e);
    }
}

function formatPrice(price) {
    return Number(price || 0).toLocaleString("fa-IR") + " تومان";
}

function getProduct(id) {
    return products.find(function (p) {
        return String(p.id) === String(id);
    });
}

function showToast(message) {
    var toast = document.getElementById("toast");

    if (!toast) {
        alert(message);
        return;
    }

    toast.textContent = message;
    toast.classList.add("show");

    clearTimeout(toast._timer);

    toast._timer = setTimeout(function () {
        toast.classList.remove("show");
    }, 3000);
}

// ================= ورود به فروشگاه =================

function goToShop() {
    var landing = document.getElementById("landing-page");
    var main = document.getElementById("main-page");

    if (landing) {
        landing.style.display = "none";
    }

    if (main) {
        main.style.display = "block";
        main.style.opacity = "1";
        main.style.visibility = "visible";
    }

    window.scrollTo(0, 0);

    renderCategories();
    renderFeatured();
    updateCartUI();
}

// ================= منوی کناری =================

function toggleMenu() {
    var menu = document.getElementById("sideMenu");
    var overlay = document.getElementById("menuOverlay");

    if (!menu || !overlay) return;

    menu.classList.toggle("show");
    overlay.classList.toggle("show");
}

function closeMenu() {
    var menu = document.getElementById("sideMenu");
    var overlay = document.getElementById("menuOverlay");

    if (menu) menu.classList.remove("show");
    if (overlay) overlay.classList.remove("show");
}

// ================= صفحات داخلی =================

function openPage(id) {
    closeMenu();

    document.querySelectorAll(".sub-page").forEach(function (page) {
        page.classList.remove("show");
    });

    var page = document.getElementById(id);

    if (!page) {
        console.error("صفحه پیدا نشد:", id);
        return;
    }

    page.classList.add("show");
    document.body.style.overflow = "hidden";

    if (id === "favoritesPage") {
        renderFavoritesPage();
    }

    if (id === "ordersPage") {
        renderOrdersPage();
    }

    if (id === "userPage") {
        checkUserLogin();
    }

    window.scrollTo(0, 0);
}

function closePage(id) {
    var page = document.getElementById(id);

    if (page) {
        page.classList.remove("show");
    }

    document.body.style.overflow = "";
}

function openUserAccount() {
    openPage("userPage");
}

function openOrders() {
    openPage("ordersPage");
}

function openFavorites() {
    openPage("favoritesPage");
}

function openContact() {
    openPage("contactPage");
}

function openAbout() {
    openPage("aboutPage");
}

function openRules() {
    openPage("rulesPage");
}

function openInstagram() {
    closeMenu();

    if (confirm("برای ورود به اینستاگرام VPN روشن است؟")) {
        window.open(
            "https://instagram.com/Hoor_collectioon",
            "_blank"
        );
    }
}

// ================= مودال =================

function openModal(id) {
    var modal = document.getElementById(id);

    if (modal) {
        modal.classList.add("show");
    }
}

function closeModal(id) {
    var modal = document.getElementById(id);

    if (modal) {
        modal.classList.remove("show");
    }
}

function openCart() {
    renderCartItems();
    openModal("cartModal");
}

// ================= دسته‌بندی‌ها =================

function renderCategories() {
    var container = document.getElementById("categoriesGrid");

    if (!container) return;

    var html = "";

    categories.forEach(function (category) {
        var count = products.filter(function (p) {
            return p.category === category.name;
        }).length;

        html +=
            '<div class="category-card" onclick="filterByCategory(\'' +
            category.name +
            '\')">';

        html +=
            '<img src="' +
            category.icon +
            '" class="category-icon" onerror="this.style.display=\'none\'">';

        html +=
            '<span class="category-name">' +
            category.name +
            "</span>";

        html +=
            '<span class="category-count">' +
            count.toLocaleString("fa-IR") +
            " محصول</span>";

        html += "</div>";
    });

    container.innerHTML = html;
}

// ================= کارت محصول =================

function card(p) {
    var isFavorite = favorites.indexOf(String(p.id)) !== -1;

    var favoriteIcon = isFavorite ? "♥" : "♡";

    var buttonText = p.stock > 0 ? "افزودن به سبد" : "ناموجود";

    var buttonDisabled = p.stock <= 0 ? "disabled" : "";

    var html = "";

    html +=
        '<div class="product-card" onclick="openProduct(\'' +
        p.id +
        '\')">';

    html += '<div class="product-img">';

    html +=
        '<button class="fav-btn" onclick="event.stopPropagation();toggleFav(\'' +
        p.id +
        '\')">' +
        favoriteIcon +
        "</button>";

    if (p.img) {
        html +=
            '<img src="' +
            p.img +
            '" onerror="this.style.display=\'none\'">';
    } else {
        html += "👗";
    }

    html += "</div>";

    html += '<div class="product-info">';

    html +=
        '<div class="product-name">' +
        p.name +
        "</div>";

    html +=
        '<div class="product-cat">' +
        p.category +
        "</div>";

    html +=
        '<div class="product-price">' +
        formatPrice(p.price) +
        "</div>";

    html +=
        '<button class="add-to-cart-btn" ' +
        buttonDisabled +
        ' onclick="event.stopPropagation();addToCart(\'' +
        p.id +
        '\')">' +
        buttonText +
        "</button>";

    html += "</div></div>";

    return html;
}

// ================= محصولات ویژه =================

function renderFeatured() {
    var container = document.getElementById("featuredGrid");

    if (!container) return;

    var html = "";

    products.slice(0, 4).forEach(function (p) {
        html += card(p);
    });

    container.innerHTML = html;
}

// ================= همه محصولات =================

function openAllProducts() {
    var page = document.getElementById("allProductsPage");

    if (!page) return;

    page.classList.add("show");
    document.body.style.overflow = "hidden";

    renderFilterTabs();
    renderAll("all");
}

function closeAllProducts() {
    var page = document.getElementById("allProductsPage");

    if (page) {
        page.classList.remove("show");
    }

    document.body.style.overflow = "";
}

function renderFilterTabs() {
    var container = document.getElementById("filterTabs");

    if (!container) return;

    var html =
        '<button onclick="renderAll(\'all\')">همه</button>';

    categories.forEach(function (category) {
        html +=
            '<button onclick="renderAll(\'' +
            category.name +
            '\')">' +
            category.name +
            "</button>";
    });

    container.innerHTML = html;
}

function renderAll(filter) {
    currentFilter = filter;

    var container = document.getElementById("allProductsGrid");

    if (!container) return;

    var list =
        filter === "all"
            ? products
            : products.filter(function (p) {
                  return p.category === filter;
              });

    var html = "";

    if (list.length === 0) {
        html =
            '<p style="text-align:center;padding:40px;">محصولی در این دسته وجود ندارد.</p>';
    } else {
        list.forEach(function (p) {
            html += card(p);
        });
    }

    container.innerHTML = html;
}

function filterByCategory(category) {
    openAllProducts();
    renderAll(category);
}

// ================= صفحه محصول =================

function openProduct(id) {
    var p = getProduct(id);

    if (!p) return;

    var title = document.getElementById("productPageTitle");
    var body = document.getElementById("productPageBody");

    if (!title || !body) return;

    title.textContent = p.name;

    var html = "";

    html +=
        '<div style="margin:15px;border-radius:18px;overflow:hidden;height:300px;">';

    html +=
        '<img src="' +
        p.img +
        '" style="width:100%;height:100%;object-fit:cover;" onerror="this.parentElement.innerHTML=\'👗\'">';

    html += "</div>";

    html += '<div style="padding:20px;">';

    html +=
        '<h1 style="font-size:20px;">' +
        p.name +
        "</h1>";

    html +=
        '<div style="color:#999;margin:8px 0;">' +
        p.category +
        "</div>";

    html +=
        '<div style="font-size:22px;font-weight:800;color:#A85D73;">' +
        formatPrice(p.price) +
        "</div>";

    if (p.description) {
        html +=
            '<div style="background:#FBEDF2;padding:12px;border-radius:12px;margin-top:12px;">' +
            p.description +
            "</div>";
    }

    if (p.stock > 0) {
        html +=
            '<button onclick="addToCart(\'' +
            p.id +
            '\')" style="width:100%;margin-top:20px;padding:15px;background:#B56B82;color:#fff;border:none;border-radius:12px;font-family:inherit;font-weight:700;font-size:15px;">افزودن به سبد</button>';
    } else {
        html +=
            '<button disabled style="width:100%;margin-top:20px;padding:15px;background:#ccc;color:#fff;border:none;border-radius:12px;font-family:inherit;font-weight:700;">ناموجود</button>';
    }

    html += "</div>";

    body.innerHTML = html;

    openPage("productPage");
}

// ================= سبد خرید =================

function addToCart(id) {
    var p = getProduct(id);

    if (!p) return;

    if (p.stock <= 0) {
        showToast("این محصول ناموجود است.");
        return;
    }

    var item = cart.find(function (x) {
        return String(x.id) === String(id);
    });

    if (item) {
        if (item.quantity >= p.stock) {
            showToast("بیشتر از موجودی نمی‌توان اضافه کرد.");
            return;
        }

        item.quantity++;
    } else {
        cart.push({
            id: String(p.id),
            quantity: 1
        });
    }

    saveStorage(STORAGE_KEYS.cart, cart);

    updateCartUI();

    showToast("محصول به سبد خرید اضافه شد.");
}

function removeFromCart(id) {
    cart = cart.filter(function (item) {
        return String(item.id) !== String(id);
    });

    saveStorage(STORAGE_KEYS.cart, cart);

    renderCartItems();
    updateCartUI();
}

function changeCartQuantity(id, amount) {
    var item = cart.find(function (x) {
        return String(x.id) === String(id);
    });

    var p = getProduct(id);

    if (!item || !p) return;

    item.quantity += amount;

    if (item.quantity <= 0) {
        removeFromCart(id);
        return;
    }

    if (item.quantity > p.stock) {
        item.quantity = p.stock;
        showToast("تعداد بیشتر از موجودی محصول است.");
    }

    saveStorage(STORAGE_KEYS.cart, cart);

    renderCartItems();
    updateCartUI();
}

function getCartTotal() {
    return cart.reduce(function (total, item) {
        var p = getProduct(item.id);

        if (!p) return total;

        return total + p.price * item.quantity;
    }, 0);
}

function getCartCount() {
    return cart.reduce(function (total, item) {
        return total + item.quantity;
    }, 0);
}

function renderCartItems() {
    var container = document.getElementById("cartItems");
    var totalElement = document.getElementById("cartModalTotal");

    if (!container) return;

    var html = "";

    if (cart.length === 0) {
        html =
            '<div style="text-align:center;padding:25px;">سبد خرید شما خالی است.</div>';
    } else {
        cart.forEach(function (item) {
            var p = getProduct(item.id);

            if (!p) return;

            html += '<div class="cart-item">';

            html +=
                '<div class="cart-item-info">' +
                "<strong>" +
                p.name +
                "</strong>";

            html +=
                "<p>" +
                formatPrice(p.price) +
                "</p>";

            html +=
                "<p>تعداد: " +
                item.quantity.toLocaleString("fa-IR") +
                "</p>";

            html += "</div>";

            html +=
                '<div class="cart-item-actions">';

            html +=
                '<button onclick="changeCartQuantity(\'' +
                p.id +
                '\',-1)">−</button>';

            html +=
                '<button onclick="changeCartQuantity(\'' +
                p.id +
                '\',1)">+</button>';

            html +=
                '<button onclick="removeFromCart(\'' +
                p.id +
                '\')">حذف</button>';

            html += "</div>";

            html += "</div>";
        });
    }

    container.innerHTML = html;

    if (totalElement) {
        totalElement.textContent = formatPrice(getCartTotal());
    }
}

function updateCartUI() {
    var badge = document.getElementById("cartBadge");
    var bar = document.getElementById("cartBar");
    var count = document.getElementById("cartCount");
    var total = document.getElementById("cartTotal");

    var cartCount = getCartCount();
    var cartTotal = getCartTotal();

    if (badge) {
        badge.textContent = cartCount.toLocaleString("fa-IR");
        badge.style.display = cartCount > 0 ? "inline-flex" : "none";
    }

    if (bar) {
        bar.style.display = cartCount > 0 ? "flex" : "none";
    }

    if (count) {
        count.textContent = cartCount.toLocaleString("fa-IR");
    }

    if (total) {
        total.textContent = formatPrice(cartTotal);
    }
}

// ================= علاقه‌مندی‌ها =================

function toggleFav(id) {
    id = String(id);

    var index = favorites.indexOf(id);

    if (index === -1) {
        favorites.push(id);
        showToast("به علاقه‌مندی‌ها اضافه شد.");
    } else {
        favorites.splice(index, 1);
        showToast("از علاقه‌مندی‌ها حذف شد.");
    }

    saveStorage(STORAGE_KEYS.favorites, favorites);

    renderFeatured();

    if (document.getElementById("allProductsPage")?.classList.contains("show")) {
        renderAll(currentFilter);
    }

    renderFavoritesPage();
}

function renderFavoritesPage() {
    var container = document.getElementById("favoritesPageList");

    if (!container) return;

    var favoriteProducts = products.filter(function (p) {
        return favorites.indexOf(String(p.id)) !== -1;
    });

    if (favoriteProducts.length === 0) {
        container.innerHTML =
            '<div class="empty-state"><span class="empty-icon">💗</span><p>هنوز محصولی به علاقه‌مندی‌ها اضافه نکرده‌اید.</p></div>';

        return;
    }

    var html = '<div class="products-grid">';

    favoriteProducts.forEach(function (p) {
        html += card(p);
    });

    html += "</div>";

    container.innerHTML = html;
}

// ================= جستجو =================

function searchProducts() {
    var input = document.getElementById("searchInput");
    var results = document.getElementById("searchResults");

    if (!input || !results) return;

    var q = input.value.trim().toLowerCase();

    if (!q) {
        results.classList.remove("show");
        results.innerHTML = "";
        return;
    }

    var found = products.filter(function (p) {
        return (
            p.name.toLowerCase().includes(q) ||
            p.category.toLowerCase().includes(q)
        );
    });

    var html = "";

    if (found.length === 0) {
        html =
            '<div style="padding:20px;text-align:center;">محصولی پیدا نشد.</div>';
    } else {
        found.forEach(function (p) {
            html +=
                '<div style="padding:12px;border-bottom:1px solid #eee;cursor:pointer;" onclick="openProduct(\'' +
                p.id +
                '\');document.getElementById(\'searchResults\').classList.remove(\'show\');">' +
                p.name +
                " - " +
                formatPrice(p.price) +
                "</div>";
        });
    }

    results.innerHTML = html;
    results.classList.add("show");
}

// ================= حساب کاربری =================

function loginUserSub() {
    var phone = document.getElementById("userPhoneSub").value.trim();
    var name = document.getElementById("userNameSub").value.trim();

    if (!phone || !name) {
        showToast("لطفاً نام و موبایل را وارد کنید.");
        return;
    }

    if (!/^09\d{9}$/.test(phone)) {
        showToast("شماره موبایل معتبر نیست.");
        return;
    }

    var user = {
        phone: phone,
        name: name
    };

    saveStorage(STORAGE_KEYS.user, user);

    checkUserLogin();

    showToast("ورود با موفقیت انجام شد.");
}

function checkUserLogin() {
    var user = loadStorage(STORAGE_KEYS.user, null);

    var loggedOut = document.getElementById("userLoggedOut");
    var loggedIn = document.getElementById("userLoggedIn");

    if (!loggedOut || !loggedIn) return;

    if (user) {
        loggedOut.style.display = "none";
        loggedIn.style.display = "block";

        var name = document.getElementById("welcomeName");
        var phone = document.getElementById("welcomePhone");

        if (name) name.textContent = "سلام " + user.name;
        if (phone) phone.textContent = user.phone;
    } else {
        loggedOut.style.display = "block";
        loggedIn.style.display = "none";
    }
}

function logoutUser() {
    localStorage.removeItem(STORAGE_KEYS.user);

    checkUserLogin();

    showToast("از حساب کاربری خارج شدید.");
}

// ================= سفارشات =================

function renderOrdersPage() {
    var container = document.querySelector("#ordersPage .sub-page-body");

    if (!container) return;

    var orders = loadStorage(STORAGE_KEYS.orders, []);

    if (orders.length === 0) {
        container.innerHTML =
            '<div class="empty-state"><span class="empty-icon">📭</span><p>سفارشی ثبت نشده است.</p></div>';

        return;
    }

    var html = "";

    orders.slice().reverse().forEach(function (order) {
        html +=
            '<div style="background:#fff;padding:15px;margin-bottom:12px;border-radius:14px;border:1px solid #eee;">';

        html +=
            "<strong>شماره سفارش: " +
            (order.id || "-") +
            "</strong>";

        html +=
            "<p>مبلغ: " +
            formatPrice(order.total) +
            "</p>";

        html +=
            "<p>وضعیت: " +
            (order.status || "در انتظار پرداخت") +
            "</p>";

        html += "</div>";
    });

    container.innerHTML = html;
}

// ================= تکمیل سفارش =================

function checkout() {
    if (cart.length === 0) {
        showToast("سبد خرید شما خالی است.");
        return;
    }

    closeModal("cartModal");

    var user = loadStorage(STORAGE_KEYS.user, null);

    var nameInput = document.getElementById("checkoutName");
    var phoneInput = document.getElementById("checkoutPhone");

    if (user) {
        if (nameInput && !nameInput.value) {
            nameInput.value = user.name;
        }

        if (phoneInput && !phoneInput.value) {
            phoneInput.value = user.phone;
        }
    }

    openPage("checkoutPage");
}

// ================= پرداخت ترب‌پی =================

async function payWithTorobPay() {
    if (cart.length === 0) {
        showToast("سبد خرید شما خالی است.");
        return;
    }

    var name = document.getElementById("checkoutName").value.trim();
    var phone = document.getElementById("checkoutPhone").value.trim();
    var address = document.getElementById("checkoutAddress").value.trim();

    if (!name || !phone || !address) {
        showToast("لطفاً نام، موبایل و آدرس را کامل وارد کنید.");
        return;
    }

    if (!/^09\d{9}$/.test(phone)) {
        showToast("شماره موبایل معتبر نیست.");
        return;
    }

    var orderItems = [];

    cart.forEach(function (item) {
        var p = getProduct(item.id);

        if (!p) return;

        orderItems.push({
            id: p.id,
            name: p.name,
            category: p.category,
            price: p.price,
            quantity: item.quantity
        });
    });

    if (orderItems.length === 0) {
        showToast("محصولی برای ثبت سفارش وجود ندارد.");
        return;
    }

    var total = getCartTotal();

    var order = {
        customer_name: name,
        phone: phone,
        address: address,
        items: orderItems,
        total: total,
        status: "pending",
        payment_method: "torobpay",
        created_at: new Date().toISOString()
    };

    var confirmed = confirm(
        "مبلغ سفارش شما " +
        formatPrice(total) +
        " است.\n\n" +
        "برای ادامه به صفحه پرداخت ترب‌پی منتقل می‌شوید. ادامه می‌دهید؟"
    );

    if (!confirmed) return;

    // تلاش برای ثبت سفارش در Supabase
    try {
        var client = getSupabaseClient();

        if (client) {
            var result = await client
                .from("orders")
                .insert([order]);

            if (result.error) {
                console.error("خطای ثبت سفارش در Supabase:", result.error);

                showToast(
                    "ثبت سفارش در پایگاه داده با خطا مواجه شد. پرداخت انجام نشد."
                );

                return;
            }
        } else {
            console.warn(
                "Supabase Client پیدا نشد؛ سفارش در حافظه محلی ذخیره می‌شود."
            );

            var localOrders = loadStorage(STORAGE_KEYS.orders, []);

            order.id = "LOCAL-" + Date.now();

            localOrders.push(order);

            saveStorage(STORAGE_KEYS.orders, localOrders);
        }

        // پاک کردن سبد فقط بعد از ثبت سفارش
        cart = [];

        saveStorage(STORAGE_KEYS.cart, cart);

        updateCartUI();

        renderCartItems();

        // انتقال به ترب‌پی
        window.location.href = TOROBPAY_URL;

    } catch (error) {
        console.error("خطای پرداخت:", error);

        showToast("خطا در ثبت سفارش. لطفاً دوباره تلاش کنید.");
    }
}

// ================= پیدا کردن Supabase =================

function getSupabaseClient() {
    if (window.supabaseClient) {
        return window.supabaseClient;
    }

    if (window.supabaseDB) {
        return window.supabaseDB;
    }

    if (window.db) {
        return window.db;
    }

    return null;
}

// ================= اسلایدر =================

function updateSlider() {
    var wrapper = document.getElementById("sliderWrapper");

    if (!wrapper) return;

    var slides = wrapper.children;

    if (!slides.length) return;

    if (currentSlide >= slides.length) {
        currentSlide = 0;
    }

    if (currentSlide < 0) {
        currentSlide = slides.length - 1;
    }

    wrapper.style.transform =
        "translateX(" + currentSlide * 100 + "%)";

    renderSliderDots();
}

function renderSliderDots() {
    var container = document.getElementById("sliderDots");
    var wrapper = document.getElementById("sliderWrapper");

    if (!container || !wrapper) return;

    var slidesCount = wrapper.children.length;

    var html = "";

    for (var i = 0; i < slidesCount; i++) {
        html +=
            '<button class="slider-dot ' +
            (i === currentSlide ? "active" : "") +
            '" onclick="goToSlide(' +
            i +
            ')"></button>';
    }

    container.innerHTML = html;
}

function slideNext() {
    var wrapper = document.getElementById("sliderWrapper");

    if (!wrapper || !wrapper.children.length) return;

    currentSlide++;

    if (currentSlide >= wrapper.children.length) {
        currentSlide = 0;
    }

    updateSlider();
}

function slidePrev() {
    var wrapper = document.getElementById("sliderWrapper");

    if (!wrapper || !wrapper.children.length) return;

    currentSlide--;

    if (currentSlide < 0) {
        currentSlide = wrapper.children.length - 1;
    }

    updateSlider();
}

function goToSlide(index) {
    currentSlide = index;
    updateSlider();
}

function startSlider() {
    clearInterval(sliderInterval);

    sliderInterval = setInterval(function () {
        slideNext();
    }, 5000);
}

// ================= راه‌اندازی =================

window.addEventListener("load", function () {
    renderCategories();
    renderFeatured();

    checkUserLogin();

    updateCartUI();

    renderCartItems();

    renderSliderDots();

    startSlider();
});

// ================= دسترسی توابع از HTML =================

window.goToShop = goToShop;
window.toggleMenu = toggleMenu;
window.openUserAccount = openUserAccount;
window.openOrders = openOrders;
window.openFavorites = openFavorites;
window.openContact = openContact;
window.openAbout = openAbout;
window.openRules = openRules;
window.openInstagram = openInstagram;
window.openCart = openCart;
window.closeModal = closeModal;
window.openModal = openModal;
window.closePage = closePage;
window.openAllProducts = openAllProducts;
window.closeAllProducts = closeAllProducts;
window.filterByCategory = filterByCategory;
window.openProduct = openProduct;
window.addToCart = addToCart;
window.removeFromCart = removeFromCart;
window.changeCartQuantity = changeCartQuantity;
window.toggleFav = toggleFav;
window.searchProducts = searchProducts;
window.loginUserSub = loginUserSub;
window.logoutUser = logoutUser;
window.checkout = checkout;
window.payWithTorobPay = payWithTorobPay;
window.slideNext = slideNext;
window.slidePrev = slidePrev;
window.goToSlide = goToSlide;
window.renderAll = renderAll;
