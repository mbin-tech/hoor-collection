var products = [
    { id: "1", name: 'کت آهویی', category: 'هودی و کت', price: 4980000, img: 'kat-ahooi-1.jpg', stock: 3, description: 'فری سایز تا ۴۴' },
    { id: "2", name: 'کت کابوی', category: 'هودی و کت', price: 5100000, img: 'kat-cowboy-1.jpg', stock: 3, description: 'قد ۶۰' },
    { id: "3", name: 'بافت', category: 'بلوز', price: 3980000, img: 'bafte-1.jpg', stock: 1, description: 'قد ۵۶' },
    { id: "4", name: 'دورس', category: 'دورس', price: 3980000, img: 'doores-1.jpg', stock: 1, description: '' },
    { id: "5", name: 'تل پرادا', category: 'اکسسوری', price: 480000, img: 'telle-parada-1.jpg', stock: 11, description: 'تزئین مو' }
];
var cats = ['شلوار و دامن', 'شال و روسری', 'اکسسوری', 'دورس', 'هودی و کت', 'بلوز'];
var catIcons = { 'شلوار و دامن': 'cat-shlvar.png', 'شال و روسری': 'cat-shal.png', 'اکسسوری': 'cat-aksessory.png', 'دورس': 'cat-doores.png', 'هودی و کت': 'cat-hoody.png', 'بلوز': 'cat-bloooz.png' };

var cart = [], favs = [];
try { cart = JSON.parse(localStorage.getItem('hoor_cart')) || []; } catch(e) {}
try { favs = JSON.parse(localStorage.getItem('hoor_favorites')) || []; } catch(e) {}

var currentFilter = 'all', currentSlide = 0;
var slides = document.querySelectorAll('.slide');
var sliderInterval;

function openShop() {
    document.getElementById('landing-page').style.display = 'none';
    document.getElementById('main-page').style.display = 'block';
    window.scrollTo(0, 0);
}
function toggleMenu() {
    document.getElementById('sideMenu').classList.toggle('show');
    document.getElementById('menuOverlay').classList.toggle('show');
}
function openModal(id) { document.getElementById(id).classList.add('show'); }
function closeModal(id) { document.getElementById(id).classList.remove('show'); }
function openCart() { openModal('cartModal'); renderCart(); }
function openSubPage(id) {
    document.querySelectorAll('.sub-page').forEach(function(p) { p.classList.remove('show'); });
    document.getElementById(id).classList.add('show');
    document.body.style.overflow = 'hidden';
}
function closeSubPage(id) {
    document.getElementById(id).classList.remove('show');
    document.body.style.overflow = '';
}
function goToUser() { toggleMenu(); openSubPage('userPage'); }
function goToOrders() { toggleMenu(); openSubPage('ordersPage'); }
function goToFavorites() { toggleMenu(); openSubPage('favoritesPage'); renderFav(); }
function goToContact() { toggleMenu(); openSubPage('contactPage'); }
function goToAbout() { toggleMenu(); openSubPage('aboutPage'); }
function goToRules() { toggleMenu(); openSubPage('rulesPage'); }
function goToInstagram() { toggleMenu(); if (confirm('VPN روشن است؟')) window.location.href = 'https://instagram.com/Hoor_collectioon'; }

function goToSlide(i) {
    currentSlide = i;
    document.getElementById('sliderWrapper').style.transform = 'translateX(' + (i * 100) + '%)';
    var dots = document.getElementById('sliderDots');
    var html = '';
    for (var k = 0; k < slides.length; k++) html += '<span class="' + (k === i ? 'active' : '') + '"></span>';
    dots.innerHTML = html;
}
function slideNext() { currentSlide = (currentSlide + 1) % slides.length; goToSlide(currentSlide); }
function slidePrev() { currentSlide = (currentSlide - 1 + slides.length) % slides.length; goToSlide(currentSlide); }

function renderCategories() {
    var html = '';
    cats.forEach(function(cat) {
        var count = products.filter(function(p) { return p.category === cat; }).length;
        html += '<div class="category-card" onclick="filterCat(\'' + cat + '\')">';
        html += '<img src="' + catIcons[cat] + '" class="category-icon" onerror="this.style.display=\'none\'">';
        html += '<span class="category-name">' + cat + '</span>';
        html += '<span class="category-count">' + count + ' محصول</span>';
        html += '</div>';
    });
    document.getElementById('categoriesGrid').innerHTML = html;
}

function makeCard(p) {
    var btn = p.stock > 0
        ? '<button class="add-to-cart-btn" onclick="event.stopPropagation();addToCart(\'' + p.id + '\')">افزودن به سبد</button>'
        : '<button class="add-to-cart-btn" disabled>ناموجود</button>';
    var isFav = favs.indexOf(p.id) !== -1;
    return '<div class="product-card" onclick="openProduct(\'' + p.id + '\')">' +
        '<div class="product-img">' +
        '<button class="fav-btn ' + (isFav ? 'active' : '') + '" onclick="event.stopPropagation();toggleFav(\'' + p.id + '\')">' + (isFav ? '♥' : '♡') + '</button>' +
        (p.img ? '<img src="' + p.img + '">' : '👗') +
        '</div><div class="product-info">' +
        '<div class="product-name">' + p.name + '</div>' +
        '<div class="product-cat">' + p.category + '</div>' +
        '<div class="product-price">' + p.price.toLocaleString() + ' تومان</div>' + btn +
        '</div></div>';
}

function renderFeatured() {
    var html = '';
    products.slice(0, 4).forEach(function(p) { html += makeCard(p); });
    document.getElementById('featuredGrid').innerHTML = html;
}

function openAllProducts() {
    document.getElementById('allProductsPage').classList.add('show');
    document.body.style.overflow = 'hidden';
    currentFilter = 'all';
    renderTabs();
    renderAll('all');
}
function closeAllProducts() {
    document.getElementById('allProductsPage').classList.remove('show');
    document.body.style.overflow = '';
}
function renderTabs() {
    var html = '<button class="' + (currentFilter === 'all' ? 'active' : '') + '" onclick="renderAll(\'all\')">همه</button>';
    cats.forEach(function(c) { html += '<button class="' + (currentFilter === c ? 'active' : '') + '" onclick="renderAll(\'' + c + '\')">' + c + '</button>'; });
    document.getElementById('filterTabs').innerHTML = html;
}
function renderAll(filter) {
    currentFilter = filter;
    var list = filter === 'all' ? products : products.filter(function(p) { return p.category === filter; });
    var html = '';
    if (!list.length) html = '<p style="text-align:center;grid-column:1/-1;padding:40px;color:#999;">محصولی نیست</p>';
    else list.forEach(function(p) { html += makeCard(p); });
    document.getElementById('allProductsGrid').innerHTML = html;
    renderTabs();
}

function toast(msg) {
    var t = document.getElementById('toast');
    t.textContent = msg;
    t.classList.add('show');
    setTimeout(function() { t.classList.remove('show'); }, 2500);
}

function saveCart() { localStorage.setItem('hoor_cart', JSON.stringify(cart)); }
function addToCart(id) {
    var p = products.find(function(x) { return x.id === id; });
    if (!p || p.stock <= 0) { toast('ناموجود'); return; }
    var ex = cart.find(function(i) { return i.id === id; });
    if (ex) ex.qty++; else cart.push({ id: p.id, name: p.name, price: p.price, qty: 1 });
    toast('به سبد اضافه شد ✓'); saveCart(); updateCartBar();
}
function updateCartBar() {
    var count = cart.reduce(function(s, i) { return s + i.qty; }, 0);
    var total = cart.reduce(function(s, i) { return s + (i.price * i.qty); }, 0);
    var bar = document.getElementById('cartBar'), badge = document.getElementById('cartBadge');
    if (count > 0) {
        bar.style.display = 'flex';
        if (badge) { badge.style.display = 'flex'; badge.textContent = count; }
        document.getElementById('cartCount').textContent = count;
        document.getElementById('cartTotal').textContent = total.toLocaleString() + ' تومان';
    } else {
        bar.style.display = 'none';
        if (badge) badge.style.display = 'none';
    }
    saveCart();
}
function renderCart() {
    var c = document.getElementById('cartItems');
    if (!cart.length) {
        c.innerHTML = '<p style="text-align:center;color:#999;padding:30px;">خالی است</p>';
        document.getElementById('cartModalTotal').textContent = '۰';
        return;
    }
    var html = '', total = 0;
    cart.forEach(function(i) {
        total += i.price * i.qty;
        html += '<div class="cart-item"><div class="cart-item-info"><div class="cart-item-name">' + i.name + '</div><div class="cart-item-price">' + i.price.toLocaleString() + '</div></div><div class="cart-item-qty"><button onclick="changeQty(\'' + i.id + '\',-1)">−</button><span>' + i.qty + '</span><button onclick="changeQty(\'' + i.id + '\',1)">+</button></div></div>';
    });
    c.innerHTML = html;
    document.getElementById('cartModalTotal').textContent = total.toLocaleString();
}
function changeQty(id, d) {
    var item = cart.find(function(i) { return i.id === id; });
    if (!item) return;
    item.qty += d;
    if (item.qty <= 0) cart = cart.filter(function(i) { return i.id !== id; });
    saveCart(); renderCart(); updateCartBar();
}

function toggleFav(id) {
    var idx = favs.indexOf(id);
    if (idx === -1) { favs.push(id); toast('♥'); } else { favs.splice(idx, 1); toast('حذف'); }
    localStorage.setItem('hoor_favorites', JSON.stringify(favs));
    renderFeatured(); renderFav();
}
function renderFav() {
    var c = document.getElementById('favList');
    if (!favs.length) { c.innerHTML = '<p style="text-align:center;color:#999;padding:30px;">خالی</p>'; return; }
    var html = '<div class="products-grid" style="grid-template-columns:repeat(2,1fr);">';
    favs.forEach(function(id) { var p = products.find(function(x) { return x.id === id; }); if (p) html += makeCard(p); });
    html += '</div>';
    c.innerHTML = html;
}

function doSearch() {
    var q = document.getElementById('searchInput').value.trim().toLowerCase();
    var r = document.getElementById('searchResults');
    if (!q) { r.classList.remove('show'); return; }
    var found = products.filter(function(p) { return p.name.toLowerCase().includes(q); });
    if (!found.length) r.innerHTML = '<div style="padding:20px;text-align:center;">نیست</div>';
    else {
        var html = '';
        found.forEach(function(p) { html += '<div style="padding:14px;border-bottom:1px solid #eee;cursor:pointer;" onclick="openProduct(\'' + p.id + '\');document.getElementById(\'searchResults\').classList.remove(\'show\');">' + p.name + '</div>'; });
        r.innerHTML = html;
    }
    r.classList.add('show');
}
function filterCat(cat) { openAllProducts(); renderAll(cat); }

function openProduct(id) {
    var p = products.find(function(x) { return x.id === id; });
    if (!p) return;
    var html = '<div style="margin:15px;border-radius:18px;overflow:hidden;height:350px;"><img src="' + p.img + '" style="width:100%;height:100%;object-fit:cover;"></div>';
    html += '<div style="padding:15px;"><h1 style="font-size:20px;margin-bottom:8px;">' + p.name + '</h1><div style="color:#999;font-size:12px;margin-bottom:12px;">' + p.category + '</div><div style="font-size:20px;font-weight:800;color:#A85D73;">' + p.price.toLocaleString() + ' تومان</div></div>';
    html += '<div style="padding:15px;position:fixed;bottom:0;left:0;right:0;background:#fff;"><button onclick="addToCart(\'' + p.id + '\')" style="width:100%;padding:15px;border-radius:12px;background:#B56B82;color:#fff;border:none;font-family:inherit;font-weight:700;">افزودن به سبد</button></div>';
    document.getElementById('pTitle').textContent = p.name;
    document.getElementById('pBody').innerHTML = html;
    openSubPage('productPage');
}

function doLogin() {
    var phone = document.getElementById('uPhone').value.trim();
    var name = document.getElementById('uName').value.trim();
    if (!phone || !name) { toast('همه فیلدها'); return; }
    localStorage.setItem('hoor_user', JSON.stringify({ phone: phone, name: name }));
    var w = document.getElementById('welcomeMsg');
    w.textContent = 'سلام ' + name + ' 👋';
    w.style.display = 'block';
    toast('خوش آمدید');
}

function goToCheckout() {
    if (!cart.length) { toast('سبد خالی'); return; }
    closeModal('cartModal');
    openSubPage('checkoutPage');
}
function payTorob() {
    if (!document.getElementById('cAddr').value.trim()) { toast('آدرس'); return; }
    cart = []; saveCart(); updateCartBar();
    setTimeout(function() { window.location.href = 'https://torobpay.com/pay/00287566'; }, 1000);
}

window.addEventListener('load', function() {
    renderCategories();
    renderFeatured();
    updateCartBar();
    goToSlide(0);
    sliderInterval = setInterval(slideNext, 5000);
});
