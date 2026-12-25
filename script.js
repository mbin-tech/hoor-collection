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

function goToShop() {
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

var tempCategories = [
    { id: 1, name: 'شلوار و دامن', icon: 'cat-shlvar.png' },
    { id: 2, name: 'شال و روسری', icon: 'cat-shal.png' },
    { id: 3, name: 'اکسسوری', icon: 'cat-aksessory.png' },
    { id: 4, name: 'دورس', icon: 'cat-doores.png' },
    { id: 5, name: 'هودی و کت', icon: 'cat-hoody.png' },
    { id: 6, name: 'بلوز', icon: 'cat-bloooz.png' }
];

var tempProducts = [
    { id: "1", name: 'کت آهویی', category: 'هودی و کت', price: 4980000, old_price: null, img: 'kat-ahooi-1.jpg', images: ['kat-ahooi-1.jpg'], stock: 3, description: 'فری سایز تا ۴۴' },
    { id: "2", name: 'کت کابوی', category: 'هودی و کت', price: 5100000, old_price: null, img: 'kat-cowboy-1.jpg', images: ['kat-cowboy-1.jpg'], stock: 3, description: 'قد ۶۰ - فری سایز تا ۴۴' },
    { id: "3", name: 'بافت', category: 'بلوز', price: 3980000, old_price: null, img: 'bafte-1.jpg', images: ['bafte-1.jpg', 'bafte-2.jpg', 'bafte-3.jpg', 'bafte-4.jpg', 'bafte-5.jpg'], stock: 1, description: 'قد ۵۶ - فری سایز 34 تا ۴۴' },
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

// ===== اتصال به Supabase =====
var supabaseDb = null;
function initSupabaseForStock() {
    if (typeof window.db !== 'undefined' && window.db) {
        supabaseDb = window.db;
    } else if (typeof window.supabase !== 'undefined' && window.supabase.createClient) {
        try {
            supabaseDb = window.supabase.createClient(
                'https://qcxtxuesbvuhraokyzyu.supabase.co',
                'sb_publishable_yCHUbgjbnsMNlZWlimYJQg_LlzkSpyE'
            );
        } catch (e) {}
    }
}

async function checkStockFromDB(productId) {
    if (!supabaseDb) return null;
    try {
        var result = await supabaseDb.from('products').select('stock').eq('id', productId).single();
        if (result.data && result.data.stock !== undefined) {
            return result.data.stock;
        }
    } catch (e) {}
    return null;
}

// ===== کم کردن موجودی از Supabase بعد از سفارش =====
async function decreaseStockInDB() {
    if (!supabaseDb) return;
    for (var i = 0; i < cart.length; i++) {
        var item = cart[i];
        try {
            var res = await supabaseDb.from('products').select('stock').eq('id', item.id).single();
            if (res.data && res.data.stock !== undefined) {
                var newStock = res.data.stock - item.qty;
                if (newStock < 0) newStock = 0;
                await supabaseDb.from('products').update({ stock: newStock }).eq('id', item.id);
            }
        } catch (e) {
            console.log('Stock decrease error:', e);
        }
    }
}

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
    html += '<button class="fav-btn ' + (isFav ? 'active' : '') + '" onclick="event.stopPropagation(); toggleFavorite(\'' + id + '\')">' + (isFav ? '♥' : '♡') + '</button>';
    if (badge) html += badge;
    if (p.img) { html += '<img src="' + p.img + '" alt="' + p.name + '">'; } else { html += '👗'; }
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
    var featured = tempProducts.slice(0, 4);
    var html = '';
    featured.forEach(function(p) { html += createProductCard(p); });
    grid.innerHTML = html;
}

function openAllProducts() {
    var page = document.getElementById('allProductsPage');
    if (!page) return;
    closeMenu();
    document.querySelectorAll('.sub-page').forEach(function(p) { p.classList.remove('show'); });
    page.classList.add('show');
    page.scrollTop = 0;
    document.body.style.overflow = 'hidden';
    currentFilter = 'all';
    renderFilterTabs();
    renderAllProducts('all');
}
function closeAllProducts() { closePage('allProductsPage'); }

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
        grid.innerHTML = '<p style="text-align:center;grid-column:1/-1;padding:40px;color:#A09098;">محصولی در این دسته وجود ندارد</p>';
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

async function addToCart(productId) {
    var product = tempProducts.find(function(p) { return String(p.id) === String(productId); });
    if (!product) return;

    var dbStock = await checkStockFromDB(productId);
    if (dbStock !== null) {
        product.stock = dbStock;
        if (dbStock <= 0) {
            showToast('اتمام موجودی');
            renderFeaturedProducts();
            if (document.getElementById('allProductsPage').classList.contains('show')) renderAllProducts(currentFilter);
            return;
        }
    }

    if (product.stock <= 0) { showToast('اتمام موجودی'); return; }

    if (product.images && product.images.length > 1) {
        openColorModal(product);
        return;
    }

    addItemToCart(product, null);
}

function openColorModal(product) {
    var optionsDiv = document.getElementById('colorOptions');
    var html = '';
    product.images.forEach(function(src, i) {
        html += '<div style="text-align:center; cursor:pointer; border:2px solid #F5D5E0; border-radius:12px; padding:5px;" onclick="selectColorOption(' + i + ')" id="colorOpt' + i + '">';
        html += '<img src="' + src + '" style="width:70px; height:90px; object-fit:cover; border-radius:8px;">';
        html += '<div style="font-size:11px; margin-top:4px; color:#6B5762;">رنگ ' + (i + 1) + '</div>';
        html += '</div>';
    });
    optionsDiv.innerHTML = html;
    window._currentColorProduct = product;
    window._selectedColorIndex = null;
    openModal('colorModal');
}

function selectColorOption(index) {
    window._selectedColorIndex = index;
    document.querySelectorAll('#colorOptions > div').forEach(function(el, i) {
        el.style.borderColor = (i === index) ? '#B56B82' : '#F5D5E0';
        el.style.borderWidth = (i === index) ? '3px' : '2px';
    });
}

async function confirmColorSelection() {
    if (window._selectedColorIndex === null) {
        showToast('لطفاً یک رنگ انتخاب کنید');
        return;
    }
    var product = window._currentColorProduct;
    if (!product) return;

    var dbStock = await checkStockFromDB(product.id);
    if (dbStock !== null) {
        product.stock = dbStock;
        if (dbStock <= 0) {
            showToast('اتمام موجودی');
            closeModal('colorModal');
            renderFeaturedProducts();
            if (document.getElementById('allProductsPage').classList.contains('show')) renderAllProducts(currentFilter);
            return;
        }
    }

    var selectedImage = product.images[window._selectedColorIndex];
    addItemToCart(product, selectedImage);
    closeModal('colorModal');
    window._currentColorProduct = null;
    window._selectedColorIndex = null;
}

function addItemToCart(product, selectedImage) {
    var productId = String(product.id);
    var existing = cart.find(function(item) {
        return String(item.id) === productId && (!selectedImage || item.selectedImage === selectedImage);
    });
    var alreadyInCart = existing ? existing.qty : 0;
    if (alreadyInCart >= product.stock) { showToast('بیشتر از موجودی نمی‌توانید سفارش دهید'); return; }

    if (existing) {
        existing.qty++;
    } else {
        var colorIndex = selectedImage && product.images ? product.images.indexOf(selectedImage) : -1;
        var colorLabel = colorIndex !== -1 ? 'رنگ ' + (colorIndex + 1) : '';
        cart.push({
            id: productId,
            name: product.name,
            price: product.price,
            qty: 1,
            selectedImage: selectedImage || null,
            selectedColorLabel: colorLabel
        });
    }
    showToast('به سبد اضافه شد ✓');
    saveCart(); updateCartBar();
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
        container.innerHTML = '<p style="text-align:center;color:#A09098;padding:30px;">سبد خرید خالی است</p>';
        document.getElementById('cartModalTotal').textContent = '۰ تومان';
        return;
    }
    var html = '';
    var total = 0;
    cart.forEach(function(item) {
        total += item.price * item.qty;
        var colorText = item.selectedColorLabel ? ' (' + item.selectedColorLabel + ')' : '';
        html += '<div class="cart-item">';
        if (item.selectedImage) {
            html += '<img src="' + item.selectedImage + '" style="width:40px; height:50px; object-fit:cover; border-radius:6px; margin-left:8px;">';
        }
        html += '<div class="cart-item-info"><div class="cart-item-name">' + item.name + colorText + '</div><div class="cart-item-price">' + item.price.toLocaleString() + ' تومان</div></div><div class="cart-item-qty"><button onclick="changeQty(\'' + item.id + '\', -1)">−</button><span>' + item.qty + '</span><button onclick="changeQty(\'' + item.id + '\', 1)">+</button></div></div>';
    });
    container.innerHTML = html;
    document.getElementById('cartModalTotal').textContent = total.toLocaleString() + ' تومان';
}

function changeQty(id, delta) {
    var item = cart.find(function(i) { return String(i.id) === String(id); });
    if (!item) return;
    if (delta > 0) {
        var product = tempProducts.find(function(p) { return String(p.id) === String(id); });
        if (product && item.qty >= product.stock) { showToast('بیشتر از موجودی نمی‌توانید سفارش دهید'); return; }
    }
    item.qty += delta;
    if (item.qty <= 0) { cart = cart.filter(function(i) { return String(i.id) !== String(id); }); }
    saveCart(); renderCartItems(); updateCartBar();
}

function saveFavorites() { localStorage.setItem('hoor_favorites', JSON.stringify(favorites)); }
function toggleFavorite(id) {
    id = String(id);
    var idx = favorites.indexOf(id);
    if (idx === -1) { favorites.push(id); showToast('به علاقه‌مندی‌ها اضافه شد ♥'); }
    else { favorites.splice(idx, 1); showToast('از علاقه‌مندی‌ها حذف شد'); }
    saveFavorites(); renderFeaturedProducts();
    if (document.getElementById('allProductsPage').classList.contains('show')) renderAllProducts(currentFilter);
    if (document.getElementById('favoritesPage').classList.contains('show')) renderFavoritesPage();
}

function renderFavoritesPage() {
    var container = document.getElementById('favoritesPageList');
    if (!container) return;
    if (favorites.length === 0) {
        container.innerHTML = '<div class="empty-state"><span class="empty-icon">💔</span><p>لیست علاقه‌مندی خالی است</p></div>';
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
    var found = tempProducts.filter(function(p) {
        return p.name.toLowerCase().includes(query) || p.category.toLowerCase().includes(query);
    });
    if (found.length === 0) {
        results.innerHTML = '<div style="padding:20px;text-align:center;color:#A09098;font-size:13px;">موردی یافت نشد</div>';
    } else {
        var html = '';
        found.forEach(function(p) {
            html += '<div style="padding:14px 18px;border-bottom:1px solid #F0E4EA;cursor:pointer;display:flex;justify-content:space-between;align-items:center;" onclick="openProduct(\'' + p.id + '\');document.getElementById(\'searchResults\').classList.remove(\'show\');">';
            html += '<span style="font-size:13px;">' + p.name + '</span>';
            html += '<span style="color:#A85D73;font-weight:700;font-size:12px;">' + p.price.toLocaleString() + ' ت</span></div>';
        });
        results.innerHTML = html;
    }
    results.classList.add('show');
}

function filterByCategory(catName) { openAllProducts(); renderAllProducts(catName); }

function openProduct(id) {
    var p = tempProducts.find(function(x) { return String(x.id) === String(id); });
    if (!p) { showToast('محصول یافت نشد'); return; }
    var imgs = (p.images && p.images.length) ? p.images : (p.img ? [p.img] : []);
    var html = '';
    if (imgs.length > 0) {
        html += '<div class="pd-gallery"><div class="pd-main-img"><img id="pdMainImg" src="' + imgs[0] + '" alt="' + p.name + '" onerror="this.parentElement.innerHTML=\'👗\'"></div>';
        if (imgs.length > 1) {
            html += '<div class="pd-thumbs">';
            imgs.forEach(function(src, i) {
                html += '<img src="' + src + '" class="' + (i === 0 ? 'active' : '') + '" onclick="pdSwitchImg(this, \'' + src + '\')" onerror="this.style.display=\'none\'">';
            });
            html += '</div>';
        }
        html += '</div>';
    } else {
        html += '<div class="pd-main-img" style="font-size:90px;">👗</div>';
    }
    html += '<div class="pd-info"><h1 class="pd-name">' + p.name + '</h1><div class="pd-cat">' + p.category + '</div>';
    var priceHtml = '<span class="pd-price-now">' + p.price.toLocaleString() + ' تومان</span>';
    if (p.old_price) {
        var off = Math.round((1 - p.price / p.old_price) * 100);
        priceHtml = '<span class="pd-price-old">' + p.old_price.toLocaleString() + '</span>' + priceHtml + '<span class="pd-off">٪' + off + ' تخفیف</span>';
    }
    html += '<div class="pd-price-row">' + priceHtml + '</div>';
    if (p.description) { html += '<div class="pd-desc">' + p.description + '</div>'; }
    if (p.stock <= 0) { html += '<div class="pd-stock">اتمام موجودی</div>'; }
    html += '</div>';
    html += '<div class="pd-bottom-bar">';
    if (p.stock > 0) { html += '<button class="pd-buy-btn" onclick="pdAddAndBack(\'' + p.id + '\')">افزودن به سبد خرید</button>'; }
    else { html += '<button class="pd-buy-btn" disabled>اتمام موجودی</button>'; }
    html += '</div>';
    document.getElementById('productPageTitle').textContent = p.name;
    document.getElementById('productPageBody').innerHTML = html;
    openPage('productPage');
}
function pdSwitchImg(el, src) {
    document.getElementById('pdMainImg').src = src;
    document.querySelectorAll('.pd-thumbs img').forEach(function(i) { i.classList.remove('active'); });
    el.classList.add('active');
}
function pdAddAndBack(id) { addToCart(id); }

function checkUserLogin() {
    var user = null;
    try { user = JSON.parse(localStorage.getItem('hoor_user')) || null; } catch (e) { user = null; }
    var loggedOut = document.getElementById('userLoggedOut');
    var loggedIn = document.getElementById('userLoggedIn');
    if (!loggedOut || !loggedIn) return;
    if (user) {
        loggedOut.style.display = 'none';
        loggedIn.style.display = 'block';
        document.getElementById('welcomeName').textContent = 'سلام ' + user.name + ' 👋';
        document.getElementById('welcomePhone').textContent = user.phone;
    } else {
        loggedOut.style.display = 'block';
        loggedIn.style.display = 'none';
    }
}

function loginUserSub() {
    var phone = document.getElementById('userPhoneSub').value.trim();
    var name = document.getElementById('userNameSub').value.trim();
    var pass = document.getElementById('userPasswordSub').value.trim();
    if (!phone || !name || !pass) { showToast('لطفاً همه فیلدها را پر کنید'); return; }
    if (phone.length < 11) { showToast('شماره موبایل معتبر نیست'); return; }
    localStorage.setItem('hoor_user', JSON.stringify({ phone: phone, name: name }));
    showToast('خوش آمدید ' + name + ' 🌸');
    checkUserLogin();
}
function logoutUser() {
    if (!confirm('از حساب کاربری خارج می‌شوید؟')) return;
    localStorage.removeItem('hoor_user');
    showToast('خارج شدید');
    checkUserLogin();
}

function checkout() {
    if (cart.length === 0) { showToast('سبد خرید خالی است'); return; }
    var user = null;
    try { user = JSON.parse(localStorage.getItem('hoor_user')) || null; } catch (e) { user = null; }
    if (!user) { showToast('اول وارد حساب کاربری شوید'); closeModal('cartModal'); openPage('userPage'); return; }
    closeModal('cartModal');
    var nameInput = document.getElementById('checkoutName');
    var phoneInput = document.getElementById('checkoutPhone');
    if (nameInput) nameInput.value = user.name || '';
    if (phoneInput) phoneInput.value = user.phone || '';
    openPage('checkoutPage');
}

var TELEGRAM_SCRIPT_URL = 'https://script.google.com/macros/s/AKfycbxc_YL-L6YWQbpWOGdCFh3BAWDuZC7o2mMKaeg5GJGlrLmJBP4C-BidEx_2k5zrc6S9/exec';

var uploadedReceiptFile = null;

function sendOrderToTelegram(orderText) {
    var data = encodeURIComponent(JSON.stringify({ type: 'text', text: orderText }));
    return fetch(TELEGRAM_SCRIPT_URL + '?data=' + data, { method: 'GET' });
}

function sendPhotoToTelegram(file) {
    return new Promise(function(resolve, reject) {
        var img = new Image();
        var reader = new FileReader();
        reader.onload = function(e) {
            img.onload = function() {
                var canvas = document.createElement('canvas');
                var maxWidth = 200;
                var scale = Math.min(1, maxWidth / img.width);
                canvas.width = img.width * scale;
                canvas.height = img.height * scale;
                var ctx = canvas.getContext('2d');
                ctx.drawImage(img, 0, 0, canvas.width, canvas.height);
                var dataUrl = canvas.toDataURL('image/jpeg', 0.4);
                var base64Data = dataUrl.split(',')[1];
                var data = encodeURIComponent(JSON.stringify({ type: 'photo', photo: base64Data }));
                fetch(TELEGRAM_SCRIPT_URL + '?data=' + data, { method: 'GET' })
                    .then(resolve)
                    .catch(reject);
            };
            img.onerror = reject;
            img.src = e.target.result;
        };
        reader.onerror = reject;
        reader.readAsDataURL(file);
    });
}

function handleReceiptUpload(input) {
    if (input.files && input.files[0]) {
        var file = input.files[0];
        if (file.size > 5 * 1024 * 1024) {
            showToast('حجم عکس نباید بیشتر از ۵ مگابایت باشد');
            input.value = '';
            return;
        }
        uploadedReceiptFile = file;
        var reader = new FileReader();
        reader.onload = function(e) {
            document.getElementById('receiptImage').src = e.target.result;
            document.getElementById('receiptPreview').style.display = 'block';
        };
        reader.readAsDataURL(file);
    }
}

function buildOrderText(paymentMethod) {
    var name = document.getElementById('checkoutName').value.trim();
    var phone = document.getElementById('checkoutPhone').value.trim();
    var province = document.getElementById('checkoutProvince').value.trim();
    var city = document.getElementById('checkoutCity').value.trim();
    var address = document.getElementById('checkoutAddress').value.trim();
    var postal = document.getElementById('checkoutPostalCode').value.trim();
    var noteEl = document.getElementById('checkoutNote');
    var note = noteEl ? noteEl.value.trim() : '';

    var text = '🛍️ <b>سفارش جدید از حور کالکشن</b>\n\n';
    text += '👤 نام: ' + name + '\n';
    text += '📞 تلفن: ' + phone + '\n';
    text += '📍 استان: ' + province + '\n';
    text += '🏙️ شهر: ' + city + '\n';
    if (postal) {
        text += '📮 کد پستی: ' + postal + '\n';
    }
    text += '🏠 آدرس: ' + address + '\n';
    if (note) {
        text += '📝 توضیحات: ' + note + '\n';
    }
    text += '\n🛒 <b>محصولات:</b>\n';
    cart.forEach(function(item) {
        var colorPart = item.selectedColorLabel ? ' (' + item.selectedColorLabel + ')' : '';
        text += '• ' + item.name + colorPart + ' (' + item.qty + ' عدد) - ' + (item.price * item.qty).toLocaleString() + ' تومان\n';
    });
    var total = cart.reduce(function(sum, i) { return sum + (Number(i.price) * Number(i.qty)); }, 0);
    text += '\n💰 <b>مبلغ کل:</b> ' + total.toLocaleString() + ' تومان\n';
    text += '💳 <b>روش پرداخت:</b> ' + paymentMethod;
    return text;
}

async function payWithTorobPay() {
    var province = document.getElementById('checkoutProvince').value.trim();
    var city = document.getElementById('checkoutCity').value.trim();
    var address = document.getElementById('checkoutAddress').value.trim();

    if (!province || !city || !address) { 
        showToast('لطفاً استان، شهر و آدرس کامل را پر کنید'); 
        return; 
    }

    var orderText = buildOrderText('ترب پی (پرداخت اقساطی)');
    sendOrderToTelegram(orderText).then(async function() {
        await decreaseStockInDB();
        showToast('سفارش ثبت شد. انتقال به ترب پی...');
        cart = []; saveCart(); updateCartBar();
        setTimeout(function() { window.location.href = 'https://torobpay.com/pay/00287566'; }, 1500);
    }).catch(async function() {
        await decreaseStockInDB();
        showToast('سفارش ثبت شد. انتقال به ترب پی...');
        cart = []; saveCart(); updateCartBar();
        setTimeout(function() { window.location.href = 'https://torobpay.com/pay/00287566'; }, 1500);
    });
}

function payWithCard() {
    var province = document.getElementById('checkoutProvince').value.trim();
    var city = document.getElementById('checkoutCity').value.trim();
    var address = document.getElementById('checkoutAddress').value.trim();

    if (!province || !city || !address) { 
        showToast('لطفاً استان، شهر و آدرس کامل را پر کنید'); 
        return; 
    }

    uploadedReceiptFile = null;
    document.getElementById('receiptFile').value = '';
    document.getElementById('receiptPreview').style.display = 'none';
    document.getElementById('receiptImage').src = '';
    openPage('cardPage');
}

function copyCardNumber() {
    var cardNumber = '6062561005215929';
    navigator.clipboard.writeText(cardNumber).then(function() {
        showToast('شماره کارت کپی شد ✓');
    }).catch(function() {
        showToast('خطا در کپی. لطفاً دستی کپی کنید');
    });
}

async function confirmCardPayment() {
    if (!uploadedReceiptFile) {
        showToast('لطفاً ابتدا تصویر رسید پرداخت را بارگذاری کنید');
        return;
    }

    var btn = document.querySelector('#cardPage button[onclick="confirmCardPayment()"]');
    if (btn) {
        btn.disabled = true;
        btn.style.opacity = '0.6';
        btn.innerHTML = '<span>⏳</span> در حال ثبت سفارش...';
    }

    showToast('لطفاً صبر کنید...');

    var orderText = buildOrderText('کارت به کارت');

    sendOrderToTelegram(orderText).then(async function() {
        await decreaseStockInDB();
        try {
            sendPhotoToTelegram(uploadedReceiptFile).catch(function() {});
        } catch (e) {}

        setTimeout(function() {
            showToast('سفارش ثبت شد ✓ پس از بررسی رسید، ارسال انجام می‌شود');
            cart = [];
            saveCart();
            updateCartBar();
            closePage('cardPage');
            closePage('checkoutPage');
            if (btn) {
                btn.disabled = false;
                btn.style.opacity = '1';
                btn.innerHTML = '<span>✅</span> تایید و ثبت سفارش';
            }
        }, 5000);
    }).catch(async function() {
        await decreaseStockInDB();
        setTimeout(function() {
            showToast('سفارش ثبت شد ✓ پس از بررسی رسید، ارسال انجام می‌شود');
            cart = [];
            saveCart();
            updateCartBar();
            closePage('cardPage');
            closePage('checkoutPage');
            if (btn) {
                btn.disabled = false;
                btn.style.opacity = '1';
                btn.innerHTML = '<span>✅</span> تایید و ثبت سفارش';
            }
        }, 5000);
    });
}

function payWithZarinpal() { showToast('درگاه زرین‌پال در حال راه‌اندازی است...'); }

function initializeStore() {
    if (slidesCount > 0) { updateDots(); startSliderTimer(); }
    initSupabaseForStock();
    renderCategories();
    renderFeaturedProducts();
    updateCartBar();
    checkUserLogin();
}

if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', initializeStore);
else initializeStore();
