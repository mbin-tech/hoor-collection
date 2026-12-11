/* eslint-disable */
// @ts-nocheck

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

function openShop() {
    var landing = document.getElementById('landing-page');
    var main = document.getElementById('main-page');
    if (landing) { landing.classList.add('hide'); setTimeout(function() { landing.style.display = 'none'; }, 600); }
    if (main) { main.style.display = 'block'; main.style.opacity = '1'; main.style.visibility = 'visible'; }
    window.scrollTo(0, 0);
}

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

function openModal(id) { var el = document.getElementById(id); if (el) el.classList.add('show'); }
function closeModal(id) { var el = document.getElementById(id); if (el) el.classList.remove('show'); }
function openCart() { openModal('cartModal'); renderCartItems(); }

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

function goToRules() { openPage('rulesPage'); }
function goToUser() { openPage('userPage'); }
function goToOrders() { openPage('ordersPage'); }
function goToFavorites() { openPage('favoritesPage'); }
function goToContact() { openPage('contactPage'); }
function goToAbout() { openPage('aboutPage'); }

function goToInstagram() {
    closeMenu();
    if (confirm('⚠️ VPN روشن است؟')) {
        window.location.href = 'https://instagram.com/Hoor_collectioon';
    }
}
function openPortfolio() {
    closeMenu();
    if (confirm('باز شود؟')) {
        window.location.href = 'https://instagram.com/mbin.tech';
    }
}

var tempCategories = [
    { id: 1, name: 'شلوار و دامن', icon: 'cat-shlvar.png' },
    { id: 2, name: 'شال و روسری', icon: 'cat-shal.png' },
    { id: 3, name: 'اکسسوری', icon: 'cat-aksessory.png' },
    { id: 4, name: 'دورس', icon: 'cat-doores.png' },
    { id: 5, name: 'هودی و کت', icon: 'cat-hoody.png' },
    { id: 6, name: 'بلوز', icon: 'cat-bloooz.png' }
];

var tempProducts = [
    { id: "1", name: 'کت آهویی', category: 'هودی و کت', price: 4980000, old_price: null, img: 'kat-ahooi-1.jpg', stock: 3, description: 'فری سایز تا ۴۴' },
    { id: "2", name: 'کت کابوی', category: 'هودی و کت', price: 5100000, old_price: null, img: 'kat-cowboy-1.jpg', stock: 3, description: 'قد ۶۰' },
    { id: "3", name: 'بافت', category: 'بلوز', price: 3980000, old_price: null, img: 'bafte-1.jpg', stock: 1, description: 'قد ۵۶' },
    { id: "4", name: 'دورس', category: 'دورس', price: 3980000, old_price: null, img: 'doores-1.jpg', stock: 1, description: '' },
    { id: "5", name: 'تل پرادا', category: 'اکسسوری', price: 480000, old_price: null, img: 'telle-parada-1.jpg', stock: 11, description: 'تزئین مو' }
];

var currentFilter = 'all';
var cart = [];
var favorites = [];
try { cart = JSON.parse(localStorage.getItem('hoor_cart')) || []; } catch (e) { cart = []; }
try { favorites = JSON.parse(localStorage.getItem('hoor_favorites')) || []; } catch (e) { favorites = []; }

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

function createProductCard(p) {
    var id = p.id;
    var badge = '';
    if (p.stock <= 0) badge = '<span class="product-badge sold-out">اتمام موجودی</span>';
    var priceHtml = p.price.toLocaleString() + ' تومان';
    var btnHtml = p.stock > 0
        ? '<button class="add-to-cart-btn" onclick="event.stopPropagation(); addToCart(\'' + id + '\')">افزودن به سبد</button>'
        : '<button class="add-to-cart-btn" disabled>اتمام موجودی</button>';
    var isFav = favorites.indexOf(String(id)) !== -1;
    var html = '<div class="product-card" onclick="openProduct(\'' + id + '\')">';
    html += '<div class="product-img">';
    html += '<button class="fav-btn ' + (isFav ? 'active' : '') + '" onclick="event.stopPropagation(); toggleFavorite(\'' + id + '\')">' + (isFav ? '♥' : '♡') + '</button>';
    if (badge) html += badge;
    if (p.img) html += '<img src="' + p.img + '" alt="' + p.name + '">';
    else html += '👗';
    html += '</div><div class="product-info">';
    html += '<div class="product-name">' + p.name + '</div>';
    html += '<div class="product-cat">' + p.category + '</div>';
    html += '<div class="product-price">' + priceHtml + '</div>';
    html += btnHtml + '</div></div>';
    return html;
}

function renderFeaturedProducts() {
    var grid = document.getElementById('featuredGrid');
    if (!grid) return;
    var html = '';
    tempProducts.slice(0, 4).forEach(function(p) { html += createProductCard(p); });
    grid.innerHTML = html;
}

function openAllProducts() {
    var page = document.getElementById('allProductsPage');
    if (!page) return;
    closeMenu();
    page.classList.add('show');
    page.scrollTop = 0;
    document.body.style.overflow = 'hidden';
    currentFilter = 'all';
    renderFilterTabs();
    renderAllProducts('all');
}
function closeAllProducts() {
    var page = document.getElementById('allProductsPage');
    if (page) page.classList.remove('show');
    document.body.style.overflow = '';
}

function renderFilterTabs() {
    var container = document.getElementById('filterTabs');
    if (!container) return;
    var html = '<button class="' + (currentFilter === 'all' ? 'active' : '') + '" onclick="renderAllProducts(\'all\')">همه</button>';
    tempCategories.forEach(function(cat) {
        html += '<button class="' + (currentFilter === cat.name ? 'active' : '') + '" onclick="renderAllProducts(\'' + cat.name + '\')">' + cat.name + '</button>';
    });
    container.innerHTML = html;
}
function renderAllProducts(filter) {
    currentFilter = filter;
    var grid = document.getElementById('allProductsGrid');
    if (!grid) return;
    var products = filter === 'all' ? tempProducts : tempProducts.filter(function(p) { return p.category === filter; });
    if (products.length === 0) {
        grid.innerHTML = '<p style="text-align:center;grid-column:1/-1;padding:40px;color:#A09098;">محصولی نیست</p>';
        renderFilterTabs();
        return;
    }
    var html = '';
    products.forEach(function(p) { html += createProductCard(p); });
    grid.innerHTML = html;
    renderFilterTabs();
}

function showToast(msg) {
    var t = document.getElementById('toast');
    if (!t) return;
    t.textContent = msg;
    t.classList.add('show');
    setTimeout(function() { t.classList.remove('show'); }, 2500);
}

function saveCart() { localStorage.setItem('hoor_cart', JSON.stringify(cart)); }

function addToCart(productId) {
    var product = tempProducts.find(function(p) { return String(p.id) === String(productId); });
    if (!product) return;
    if (product.stock <= 0) { showToast('ناموجود'); return; }
    var existing = cart.find(function(item) { return String(item.id) === String(productId); });
    if (existing) existing.qty++;
    else cart.push({ id: productId, name: product.name, price: product.price, qty: 1 });
    showToast('به سبد اضافه شد ✓');
    saveCart();
    updateCartBar();
}

function updateCartBar() {
    var count = cart.reduce(function(sum, i) { return sum + Number(i.qty || 0); }, 0);
    var total = cart.reduce(function(sum, i) { return sum + (Number(i.price) * Number(i.qty)); }, 0);
    var bar = document.getElementById('cartBar');
    var badge = document.getElementById('cartBadge');
    var badge2 = document.getElementById('cartBadge2');
    if (bar) {
        if (count > 0) {
            bar.style.display = 'flex';
            if (badge) { badge.style.display = 'flex'; badge.textContent = count; }
            if (badge2) { badge2.style.display = 'flex'; badge2.textContent = count; }
            var cc = document.getElementById('cartCount');
            var ct = document.getElementById('cartTotal');
            if (cc) cc.textContent = count + ' آیتم';
            if (ct) ct.textContent = total.toLocaleString() + ' تومان';
        } else {
            bar.style.display = 'none';
            if (badge) badge.style.display = 'none';
            if (badge2) badge2.style.display = 'none';
        }
    }
    saveCart();
}

function renderCartItems() {
    var container = document.getElementById('cartItems');
    if (!container) return;
    if (cart.length === 0) {
        container.innerHTML = '<p style="text-align:center;color:#A09098;padding:30px;">سبد خالی است</p>';
        document.getElementById('cartModalTotal').textContent = '۰ تومان';
        return;
    }
    var html = '';
    var total = 0;
    cart.forEach(function(item) {
        total += item.price * item.qty;
        html += '<div class="cart-item">';
        html += '<div class="cart-item-info"><div class="cart-item-name">' + item.name + '</div>';
        html += '<div class="cart-item-price">' + item.price.toLocaleString() + ' ت</div></div>';
        html += '<div class="cart-item-qty">';
        html += '<button onclick="changeQty(\'' + item.id + '\', -1)">−</button>';
        html += '<span>' + item.qty + '</span>';
        html += '<button onclick="changeQty(\'' + item.id + '\', 1)">+</button>';
        html += '</div></div>';
    });
    container.innerHTML = html;
    document.getElementById('cartModalTotal').textContent = total.toLocaleString() + ' تومان';
}

function changeQty(id, delta) {
    var item = cart.find(function(i) { return String(i.id) === String(id); });
    if (!item) return;
    item.qty += delta;
    if (item.qty <= 0) cart = cart.filter(function(i) { return String(i.id) !== String(id); });
    saveCart(); renderCartItems(); updateCartBar();
}

function saveFavorites() { localStorage.setItem('hoor_favorites', JSON.stringify(favorites)); }
function toggleFavorite(id) {
    id = String(id);
    var idx = favorites.indexOf(id);
    if (idx === -1) { favorites.push(id); showToast('به علاقه‌مندی اضافه شد ♥'); }
    else { favorites.splice(idx, 1); showToast('حذف شد'); }
    saveFavorites(); renderFeaturedProducts();
    if (document.getElementById('allProductsPage').classList.contains('show')) renderAllProducts(currentFilter);
    if (document.getElementById('favoritesPage').classList.contains('show')) renderFavoritesPage();
}

function renderFavoritesPage() {
    var container = document.getElementById('favoritesPageList');
    if (!container) return;
    if (favorites.length === 0) {
        container.innerHTML = '<div class="empty-state"><span class="empty-icon">💔</span><p>خالی است</p></div>';
        return;
    }
    var html = '<div class="products-grid" style="grid-template-columns:repeat(2,1fr);">';
    favorites.forEach(function(id) {
        var p = tempProducts.find(function(x) { return String(x.id) === String(id); });
        if (p) html += createProductCard(p);
    });
    html += '</div>';
    container.innerHTML = html;
}

function searchProducts() {
    var input = document.getElementById('searchInput');
    var results = document.getElementById('searchResults');
    if (!input || !results) return;
    var query = input.value.trim().toLowerCase();
    if (query.length === 0) { results.classList.remove('show'); return; }
    var found = tempProducts.filter(function(p) { return p.name.toLowerCase().includes(query); });
    if (found.length === 0) {
        results.innerHTML = '<div style="padding:20px;text-align:center;color:#A09098;">نیست</div>';
    } else {
        var html = '';
        found.forEach(function(p) {
            html += '<div style="padding:14px;border-bottom:1px solid #eee;cursor:pointer;display:flex;justify-content:space-between;" onclick="openProduct(\'' + p.id + '\');document.getElementById(\'searchResults\').classList.remove(\'show\');">';
            html += '<span>' + p.name + '</span><span style="color:#A85D73;">' + p.price.toLocaleString() + ' ت</span></div>';
        });
        results.innerHTML = html;
    }
    results.classList.add('show');
}

function filterByCategory(catName) { openAllProducts(); renderAllProducts(catName); }

function openProduct(id) {
    var p = tempProducts.find(function(x) { return String(x.id) === String(id); });
    if (!p) return;
    var html = '<div style="margin:15px;border-radius:18px;overflow:hidden;height:350px;"><img src="' + p.img + '" style="width:100%;height:100%;object-fit:cover;" onerror="this.parentElement.innerHTML=\'👗\'"></div>';
    html += '<div style="padding:15px;"><h1 style="font-size:20px;margin-bottom:8px;">' + p.name + '</h1>';
    html += '<div style="color:#999;font-size:12px;margin-bottom:12px;">' + p.category + '</div>';
    html += '<div style="font-size:20px;font-weight:800;color:#A85D73;">' + p.price.toLocaleString() + ' تومان</div>';
    if (p.description) html += '<div style="background:#FBEDF2;padding:12px;border-radius:12px;margin-top:12px;">' + p.description + '</div>';
    html += '</div>';
    html += '<div style="padding:15px;position:fixed;bottom:0;left:0;right:0;background:#fff;"><button onclick="addToCart(\'' + p.id + '\')" style="width:100%;padding:15px;border-radius:12px;background:#B56B82;color:#fff;border:none;font-family:inherit;font-weight:700;">افزودن به سبد</button></div>';
    document.getElementById('productPageTitle').textContent = p.name;
    document.getElementById('productPageBody').innerHTML = html;
    openPage('productPage');
}

function checkUserLogin() {
    var user = null;
    try { user = JSON.parse(localStorage.getItem('hoor_user')) || null; } catch (e) { user = null; }
    var loggedOut = document.getElementById('userLoggedOut');
    var loggedIn = document.getElementById('userLoggedIn');
    if (!loggedOut || !loggedIn) return;
    if (user) {
        loggedOut.style.display = 'none';
        loggedIn.style.display = 'block';
        var wn = document.getElementById('welcomeName');
        var wp = document.getElementById('welcomePhone');
        if (wn) wn.textContent = 'سلام ' + user.name + ' 👋';
        if (wp) wp.textContent = user.phone;
    } else {
        loggedOut.style.display = 'block';
        loggedIn.style.display = 'none';
    }
}

function loginUserSub() {
    var phone = document.getElementById('userPhoneSub').value.trim();
    var name = document.getElementById('userNameSub').value.trim();
    if (!phone || !name) { showToast('همه فیلدها'); return; }
    localStorage.setItem('hoor_user', JSON.stringify({ phone: phone, name: name }));
    showToast('خوش آمدید ' + name);
    checkUserLogin();
}
function logoutUser() {
    if (!confirm('خارج شوید؟')) return;
    localStorage.removeItem('hoor_user');
    checkUserLogin();
}

function checkout() {
    if (cart.length === 0) { showToast('سبد خالی'); return; }
    var user = null;
    try { user = JSON.parse(localStorage.getItem('hoor_user')) || null; } catch (e) { user = null; }
    if (!user) { showToast('اول وارد شوید'); closeModal('cartModal'); openPage('userPage'); return; }
    closeModal('cartModal');
    var ni = document.getElementById('checkoutName');
    var pi = document.getElementById('checkoutPhone');
    if (ni) ni.value = user.name || '';
    if (pi) pi.value = user.phone || '';
    openPage('checkoutPage');
}

function payWithTorobPay() {
    var addr = document.getElementById('checkoutAddress');
    if (!addr || !addr.value.trim()) { showToast('آدرس را وارد کنید'); return; }
    cart = [];
    saveCart();
    updateCartBar();
    setTimeout(function() { window.location.href = 'https://torobpay.com/pay/00287566'; }, 1000);
}
function payWithZarinpal() { showToast('به زودی...'); }

function initializeStore() {
    sliderWrapper = document.getElementById('sliderWrapper');
    slidesCount = sliderWrapper ? sliderWrapper.children.length : 0;
    if (slidesCount > 0) { updateDots(); startSliderTimer(); }
    renderCategories();
    renderFeaturedProducts();
    updateCartBar();
    checkUserLogin();
}

if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', initializeStore);
else initializeStore();

window.goToShop = goToShop;
window.openUserAccount = openUserAccount;
window.openOrders = openOrders;
window.openFavorites = openFavorites;
window.openContact = openContact;
window.openAbout = openAbout;
window.openRules = openRules;
window.openInstagram = openInstagram;
window.toggleMenu = toggleMenu;
window.openCart = openCart;
window.closeModal = closeModal;
window.openAllProducts = openAllProducts;
window.closeAllProducts = closeAllProducts;
window.filterByCategory = filterByCategory;
window.searchProducts = searchProducts;
window.openProduct = openProduct;
window.loginUserSub = loginUserSub;
window.logoutUser = logoutUser;
window.checkout = checkout;
window.payWithTorobPay = payWithTorobPay;
window.changeQty = changeQty;
window.toggleFavorite = toggleFavorite;
window.addToCart = addToCart;
window.slideNext = slideNext;
window.slidePrev = slidePrev;
window.goToSlide = goToSlide;
window.closePage = closePage;
window.renderAllProducts = renderAllProducts;
