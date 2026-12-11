function goToShop() {
    document.getElementById('landing-page').style.display = 'none';
    document.getElementById('main-page').style.display = 'block';
    window.scrollTo(0, 0);
}

function toggleMenu() {
    document.getElementById('sideMenu').classList.toggle('show');
    document.getElementById('menuOverlay').classList.toggle('show');
}

function openPage(id) {
    document.getElementById('sideMenu').classList.remove('show');
    document.getElementById('menuOverlay').classList.remove('show');
    document.querySelectorAll('.sub-page').forEach(function(p) { p.classList.remove('show'); });
    document.getElementById(id).classList.add('show');
    document.body.style.overflow = 'hidden';
}

function closePage(id) {
    document.getElementById(id).classList.remove('show');
    document.body.style.overflow = '';
}

function openUserAccount() { openPage('userPage'); }
function openOrders() { openPage('ordersPage'); }
function openFavorites() { openPage('favoritesPage'); }
function openContact() { openPage('contactPage'); }
function openAbout() { openPage('aboutPage'); }
function openRules() { openPage('rulesPage'); }
function openInstagram() { if (confirm('VPN روشن است؟')) window.location.href = 'https://instagram.com/Hoor_collectioon'; }

function closeModal(id) { document.getElementById(id).classList.remove('show'); }
function openModal(id) { document.getElementById(id).classList.add('show'); }
function openCart() { openModal('cartModal'); }

// محصولات
var products = [
    { id: '1', name: 'کت آهویی', category: 'هودی و کت', price: 4980000, img: 'kat-ahooi-1.jpg', stock: 3, description: 'فری سایز تا ۴۴' },
    { id: '2', name: 'کت کابوی', category: 'هودی و کت', price: 5100000, img: 'kat-cowboy-1.jpg', stock: 3, description: 'قد ۶۰' },
    { id: '3', name: 'بافت', category: 'بلوز', price: 3980000, img: 'bafte-1.jpg', stock: 1, description: 'قد ۵۶' },
    { id: '4', name: 'دورس', category: 'دورس', price: 3980000, img: 'doores-1.jpg', stock: 1, description: '' },
    { id: '5', name: 'تل پرادا', category: 'اکسسوری', price: 480000, img: 'telle-parada-1.jpg', stock: 11, description: 'تزئین مو' }
];

var categories = [
    { name: 'شلوار و دامن', icon: 'cat-shlvar.png' },
    { name: 'شال و روسری', icon: 'cat-shal.png' },
    { name: 'اکسسوری', icon: 'cat-aksessory.png' },
    { name: 'دورس', icon: 'cat-doores.png' },
    { name: 'هودی و کت', icon: 'cat-hoody.png' },
    { name: 'بلوز', icon: 'cat-bloooz.png' }
];

function renderCategories() {
    var html = '';
    categories.forEach(function(c) {
        var count = products.filter(function(p) { return p.category === c.name; }).length;
        html += '<div class="category-card" onclick="filterByCategory(\'' + c.name + '\')">';
        html += '<img src="' + c.icon + '" class="category-icon" onerror="this.style.display=\'none\'">';
        html += '<span class="category-name">' + c.name + '</span>';
        html += '<span class="category-count">' + count + ' محصول</span>';
        html += '</div>';
    });
    document.getElementById('categoriesGrid').innerHTML = html;
}

function card(p) {
    var btn = p.stock > 0 ? '<button class="add-to-cart-btn" onclick="event.stopPropagation();addToCart(\'' + p.id + '\')">افزودن به سبد</button>' : '<button class="add-to-cart-btn" disabled>ناموجود</button>';
    var html = '<div class="product-card" onclick="openProduct(\'' + p.id + '\')">';
    html += '<div class="product-img">';
    html += '<button class="fav-btn" onclick="event.stopPropagation();toggleFav(\'' + p.id + '\')">♡</button>';
    if (p.img) html += '<img src="' + p.img + '">'; else html += '👗';
    html += '</div><div class="product-info">';
    html += '<div class="product-name">' + p.name + '</div>';
    html += '<div class="product-cat">' + p.category + '</div>';
    html += '<div class="product-price">' + p.price.toLocaleString() + ' تومان</div>';
    html += btn + '</div></div>';
    return html;
}

function renderFeatured() {
    var html = '';
    products.slice(0, 4).forEach(function(p) { html += card(p); });
    document.getElementById('featuredGrid').innerHTML = html;
}

function openAllProducts() {
    document.getElementById('allProductsPage').classList.add('show');
    document.body.style.overflow = 'hidden';
    renderAll('all');
}
function closeAllProducts() {
    document.getElementById('allProductsPage').classList.remove('show');
    document.body.style.overflow = '';
}
function renderAll(filter) {
    var list = filter === 'all' ? products : products.filter(function(p) { return p.category === filter; });
    var html = '';
    if (list.length === 0) html = '<p style="text-align:center;padding:40px;">محصولی نیست</p>';
    else list.forEach(function(p) { html += card(p); });
    document.getElementById('allProductsGrid').innerHTML = html;
}
function filterByCategory(cat) { openAllProducts(); renderAll(cat); }

function openProduct(id) {
    var p = products.find(function(x) { return x.id === id; });
    if (!p) return;
    var html = '<div style="margin:15px;border-radius:18px;overflow:hidden;height:300px;"><img src="' + p.img + '" style="width:100%;height:100%;object-fit:cover;" onerror="this.parentElement.innerHTML=\'👗\'"></div>';
    html += '<div style="padding:20px;"><h1 style="font-size:20px;">' + p.name + '</h1>';
    html += '<div style="color:#999;margin:8px 0;">' + p.category + '</div>';
    html += '<div style="font-size:22px;font-weight:800;color:#A85D73;">' + p.price.toLocaleString() + ' تومان</div>';
    if (p.description) html += '<div style="background:#FBEDF2;padding:12px;border-radius:12px;margin-top:12px;">' + p.description + '</div>';
    html += '<button onclick="addToCart(\'' + p.id + '\')" style="width:100%;margin-top:20px;padding:15px;background:#B56B82;color:#fff;border:none;border-radius:12px;font-family:inherit;font-weight:700;font-size:15px;">افزودن به سبد</button>';
    html += '</div>';
    document.getElementById('productPageTitle').textContent = p.name;
    document.getElementById('productPageBody').innerHTML = html;
    openPage('productPage');
}

function addToCart(id) {
    alert('محصول اضافه شد (تست)');
}

function toggleFav(id) {
    alert('علاقه‌مندی (تست)');
}

function searchProducts() {
    var q = document.getElementById('searchInput').value.trim().toLowerCase();
    var r = document.getElementById('searchResults');
    if (!q) { r.classList.remove('show'); return; }
    var found = products.filter(function(p) { return p.name.toLowerCase().includes(q); });
    if (found.length === 0) {
        r.innerHTML = '<div style="padding:20px;text-align:center;">نیست</div>';
    } else {
        var html = '';
        found.forEach(function(p) { html += '<div style="padding:12px;border-bottom:1px solid #eee;cursor:pointer;" onclick="openProduct(\'' + p.id + '\');document.getElementById(\'searchResults\').classList.remove(\'show\');">' + p.name + '</div>'; });
        r.innerHTML = html;
    }
    r.classList.add('show');
}

function loginUserSub() {
    var phone = document.getElementById('userPhoneSub').value.trim();
    var name = document.getElementById('userNameSub').value.trim();
    if (!phone || !name) { alert('همه فیلدها'); return; }
    localStorage.setItem('hoor_user', JSON.stringify({ phone: phone, name: name }));
    document.getElementById('userLoggedOut').style.display = 'none';
    document.getElementById('userLoggedIn').style.display = 'block';
    document.getElementById('welcomeName').textContent = 'سلام ' + name;
    document.getElementById('welcomePhone').textContent = phone;
}

function logoutUser() {
    localStorage.removeItem('hoor_user');
    document.getElementById('userLoggedOut').style.display = 'block';
    document.getElementById('userLoggedIn').style.display = 'none';
}

function checkout() { alert('پرداخت (تست)'); }
function payWithTorobPay() { alert('ترب پی (تست)'); }

function slideNext() {}
function slidePrev() {}
function goToSlide(i) {}

function checkUserLogin() {
    var u = null;
    try { u = JSON.parse(localStorage.getItem('hoor_user')); } catch(e) {}
    if (u) {
        document.getElementById('userLoggedOut').style.display = 'none';
        document.getElementById('userLoggedIn').style.display = 'block';
        document.getElementById('welcomeName').textContent = 'سلام ' + u.name;
        document.getElementById('welcomePhone').textContent = u.phone;
    }
}

window.addEventListener('load', function() {
    renderCategories();
    renderFeatured();
    checkUserLogin();
});
