/* eslint-disable */
// @ts-nocheck

// ===== SLIDER =====
var currentSlide = 0;
var sliderWrapper = document.getElementById('sliderWrapper');
var slidesCount = sliderWrapper ? sliderWrapper.children.length : 0;
var sliderInterval = null;

function updateDots() {
    var dotsContainer = document.getElementById('sliderDots');
    if (!dotsContainer) return;
    var html = '';
    for (var i = 0; i < slidesCount; i++) {
        html += '<span class="' + (i === currentSlide ? 'active' : '') + '" onclick="goToSlide(' + i + ')"></span>';
    }
    dotsContainer.innerHTML = html;
}
function goToSlide(index) {
    if (!sliderWrapper || !slidesCount) return;
    currentSlide = (index + slidesCount) % slidesCount;
    sliderWrapper.style.transform = 'translateX(' + (currentSlide * 100) + '%)';
    updateDots();
    resetSliderTimer();
}
function slideNext() {
    if (!sliderWrapper || !slidesCount) return;
    currentSlide = (currentSlide + 1) % slidesCount;
    sliderWrapper.style.transform = 'translateX(' + (currentSlide * 100) + '%)';
    updateDots();
    resetSliderTimer();
}
function slidePrev() {
    if (!sliderWrapper || !slidesCount) return;
    currentSlide = (currentSlide - 1 + slidesCount) % slidesCount;
    sliderWrapper.style.transform = 'translateX(' + (currentSlide * 100) + '%)';
    updateDots();
    resetSliderTimer();
}
function startSliderTimer() {
    if (!slidesCount) return;
    clearInterval(sliderInterval);
    sliderInterval = setInterval(function() {
        currentSlide = (currentSlide + 1) % slidesCount;
        sliderWrapper.style.transform = 'translateX(' + (currentSlide * 100) + '%)';
        updateDots();
    }, 5000);
}
function resetSliderTimer() {
    clearInterval(sliderInterval);
    startSliderTimer();
}

// ===== LANDING =====
function goToShop() {
    var landing = document.getElementById('landing-page');
    var main = document.getElementById('main-page');
    if (landing) { landing.classList.add('hide'); setTimeout(function() { landing.style.display = 'none'; }, 600); }
    if (main) { main.style.display = 'block'; main.style.opacity = '1'; main.style.visibility = 'visible'; }
    window.scrollTo(0, 0);
}

// ===== MENU =====
function toggleMenu() {
    var menu = document.getElementById('sideMenu');
    var overlay = document.getElementById('menuOverlay');
    if (menu) menu.classList.toggle('show');
    if (overlay) overlay.classList.toggle('show');
}
function closeMenu() {
    var menu = document.getElementById('sideMenu');
    var overlay = document.getElementById('menuOverlay');
    if (menu) menu.classList.remove('show');
    if (overlay) overlay.classList.remove('show');
}

// ===== MODALS =====
function openModal(id) { var el = document.getElementById(id); if (el) el.classList.add('show'); }
function closeModal(id) { var el = document.getElementById(id); if (el) el.classList.remove('show'); }
function openCart() { openModal('cartModal'); renderCartItems(); }

// ===== SUB PAGES =====
function openPage(pageId) {
    if (!pageId) return;
    closeMenu();
    document.querySelectorAll('.sub-page').forEach(function(p) { p.classList.remove('show'); });
    var page = document.getElementById(pageId);
    if (!page) return;
    page.classList.add('show');
    document.body.style.overflow = 'hidden';
    page.scrollTop = 0;
    if (pageId === 'userPage') checkUserLogin();
    if (pageId === 'favoritesPage') renderFavoritesPage();
}
function closePage(pageId) {
    var page = document.getElementById(pageId);
    if (page) page.classList.remove('show');
    var another = document.querySelector('.sub-page.show');
    if (!another) document.body.style.overflow = '';
}

function openRules() { openPage('rulesPage'); }
function openUserAccount() { openPage('userPage'); }
function openOrders() { openPage('ordersPage'); }
function openFavorites() { openPage('favoritesPage'); }
function openContact() { openPage('contactPage'); }
function openAbout() { openPage('aboutPage'); }

function openInstagram() {
    closeMenu();
    if (confirm('⚠️ برای دیدن پیج اینستاگرام، لطفاً ابتدا وی‌پی‌ان (VPN) خود را روشن کنید.\n\nآیا VPN شما روشن است؟')) {
        window.location.href = 'https://instagram.com/Hoor_collectioon';
    }
}
function openPortfolio() {
    closeMenu();
    if (confirm('برای دیدن نمونه‌کارهای بیشتر به پیج ما مراجعه کنید:\n@mbin.tech\n\nآیا می‌خواهید باز شود؟')) {
        window.location.href = 'https://instagram.com/mbin.tech';
    }
}

// ===== TEMP DATA =====
var tempCategories = [
    { id: 1, name: 'شلوار و دامن', icon: 'cat-shlvar.png' },
    { id: 2, name: 'شال و روسری', icon: 'cat-shal.png' },
    { id: 3, name: 'اکسسوری', icon: 'cat-aksessory.png' },
    { id: 4, name: 'دورس', icon: 'cat-doores.png' },
    { id: 5, name: 'هودی و کت', icon: 'cat-hoody.png' },
    { id: 6, name: 'بلوز', icon: 'cat-bloooz.png' }
];

// محصولات به صورت ثابت در کد (بدون نیاز به دیتابیس)
var tempProducts = [
    { id: "1", name: 'کت آهویی', category: 'هودی و کت', price: 4980000, old_price: null, img: 'kat-ahooi-1.jpg', images: ['kat-ahooi-1.jpg'], stock: 3, description: 'فری سایز تا ۴۴' },
    { id: "2", name: 'کت کابوی', category: 'هودی و کت', price: 5100000, old_price: null, img: 'kat-cowboy-1.jpg', images: ['kat-cowboy-1.jpg'], stock: 3, description: 'قد ۶۰ - فری سایز تا ۴۴' },
    { id: "3", name: 'بافت', category: 'بلوز', price: 3980000, old_price: null, img: 'bafte-1.jpg', images: ['bafte-1.jpg', 'bafte-2.jpg', 'bafte-3.jpg', 'bafte-4.jpg', 'bafte-5.jpg'], stock: 1, description: 'قد ۵۶ - فری سایز ۳۴ تا ۴۴' },
    { id: "4", name: 'دورس', category: 'دورس', price: 3980000, old_price: null, img: 'doores-1.jpg', images: ['doores-1.jpg','doores-2.jpg', 'doores-3.jpg', 'doores-4.jpg', 'doores-5.jpg'], stock: 1, description: '' },
    { id: "5", name: 'تل پرادا', category: 'اکسسوری', price: 480000, old_price: null, img: 'telle-parada-1.jpg', images: ['telle-parada-1.jpg'], stock: 11, description: 'تزئین مو' }
];

var currentFilter = 'all';
var cart = [];
var favorites = [];

try {
    cart = JSON.parse(localStorage.getItem('hoor_cart')) || [];
    favorites = JSON.parse(localStorage.getItem('hoor_favorites')) || [];
} catch (e) {
    cart = [];
    favorites = [];
}

// ===== RENDER CATEGORIES =====
function renderCategories() {
    var grid = document.getElementById('categoriesGrid');
    if (!grid) return;

    var html = '';
    tempCategories.forEach(function(cat) {
        var count = tempProducts.filter(function(p) { return p.category === cat.name; }).length;
        html += '<div class="category-card" onclick="filterByCategory(\'' + cat.name + '\')">';
        html += '<img src="' + cat.icon + '" alt="' + cat.name + '" class="category-icon" onerror="this.style.display=\'none\'">';
        html += '<span class="category-name">' + cat.name + '</span>';
        html += '<span class="category-count">' + count + ' محصول</span>';
        html += '</div>';
    });
    grid.innerHTML = html;
}

// ===== CREATE PRODUCT CARD =====
function createProductCard(p) {
    var id = p.id;
    var badge = '';

    if (p.stock <= 0) {
        badge = '<span class="product-badge sold-out">اتمام موجودی</span>';
    } else if (p.old_price) {
        badge = '<span class="product-badge">تخفیف</span>';
    }

    var priceHtml = p.price.toLocaleString() + ' تومان';
    if (p.old_price) {
        priceHtml = p.price.toLocaleString() + ' <span class="old">' + p.old_price.toLocaleString() + '</span>';
    }

    var btnHtml = p.stock > 0
        ? '<button class="add-to-cart-btn" onclick="event.stopPropagation(); addToCart(\'' + id + '\')">افزودن به سبد</button>'
        : '<button class="add-to-cart-btn" disabled>اتمام موجودی</button>';

    var isFav = favorites.indexOf(String(id)) !== -1;

    var html = '<div class="product-card" onclick="openProduct(\'' + id + '\')">';
    html += '<div class="product-img">';
    html += '<button class="fav-btn ' + (isFav ? 'active' : '') + '" onclick="event.stopPropagation();
