/* Motu Patlu — Pizza Corner & Fried Chicken
 * Upgraded Photo-Card Storefront + Animated Quick-View Modal (Pure HTML/CSS/JS)
 */
(function () {
  'use strict';

  var DELIVERY_WHATSAPP = '923427799332';
  var FEEDBACK_WHATSAPP = '923070607363';
  var CART_KEY = 'mp_official_cart_v4';
  var LAST_ORDER_KEY = 'mp_official_last_order_v4';
  var FAV_KEY = 'mp_official_favs_v4';

  var HEART_SVG = '<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"/></svg>';
  var CHECK_SVG = '<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polyline points="20 6 9 17 4 12"/></svg>';

  var CATEGORY_ORDER = [
    'All',
    'Favorites',
    'Deals',
    'Burgers',
    'Rolls & Shawarma',
    'Fried Chicken',
    'French Fries',
    'Pastas',
    'Special Pizza',
    'Traditional Pizza',
    'Stuffed Crust',
    'Specialty Crusts',
    'Platter & Sandwiches',
    'Beverages'
  ];

  var CATEGORY_NOTES = {
    'Special Pizza': 'Large includes 1000ml Drink • For Behari Kabab add Rs. 100',
    'Traditional Pizza': 'Large includes 1000ml Drink',
    'Stuffed Crust': 'Available in Medium & Large',
    'Pastas': 'F-1 (Single) & F-2 (Double)',
    'Fried Chicken': 'Injected Broast served with Bun, Sauce & Fries'
  };

  // Every Deal & Menu Item mapped to its exact appetizing photo
  var DEALS = [
    { id: 'deal-student', name: 'Student Deal', category: 'Deals', price: 450, badge: 'Value', img: 'deal-student.jpg', desc: '1-Patty Burger + 3-Pcs Wings + Fries + 345ml Drink' },
    { id: 'deal-zingra-tua', name: 'Zingra Tua Deal', category: 'Deals', price: 550, badge: 'Popular', img: 'deal-zingra.jpg', desc: '2-Zinger Shawarma + 500 ml Drink' },
    { id: 'deal-chaska', name: 'Chaska Deal', category: 'Deals', price: 1000, badge: 'Hot', img: 'deal-student.jpg', desc: '2-Zinger Burger + 6-Pcs Wings + 1-Ltr. Drink' },
    { id: 'deal-buddy', name: 'Buddy Deal', category: 'Deals', price: 1100, badge: 'Duo', img: 'deal-zingra.jpg', desc: '2-Zinger Burger + 2-Zinger Shawarma + 1-Ltr. Drink' },
    { id: 'deal-super-special', name: 'Super Special', category: 'Deals', price: 1350, badge: 'Combo', img: 'burger-zinger.jpg', desc: '2-Patty Burger + 2-Zinger Burger + 4-Pcs Wings + 1-Ltr. Drink' },
    { id: 'deal-sixer', name: 'Sixer Deal', category: 'Deals', price: 1550, badge: 'Squad', img: 'burger-zinger.jpg', desc: '5-Zinger Burgers + 1-Ltr. Drink' },
    { id: 'deal-happy', name: 'Happy Deal', category: 'Deals', price: 1700, badge: 'Best Seller', img: 'deal-pizza-feast.jpg', desc: '1-Large Pizza + 6-Pcs Wings + 1-Ltr. Drink' },
    { id: 'deal-super', name: 'Super Deal', category: 'Deals', price: 1750, badge: 'Combo', img: 'pasta-baked.jpg', desc: '1-Large Pizza + 1-F2 Pasta + 1.5-Ltr. Drink' },
    { id: 'deal-family-fun', name: 'Family Fun Deal', category: 'Deals', price: 2200, badge: 'M.P Special', img: 'deal-pizza-feast.jpg', desc: '1-Large Pizza + 2-Zinger Burgers + 6-Pcs Wings + Fries + 1.5-Ltr. Drink' },
    { id: 'deal-jumbo', name: 'Jumbo Deal', category: 'Deals', price: 2300, badge: 'Double Pizza', img: 'deal-pizza-feast.jpg', desc: '2-Large Pizza + 1.5-Ltr. Drink' },
    { id: 'deal-family-feast', name: 'Family Feast', category: 'Deals', price: 3200, badge: 'Family', img: 'deal-pizza-feast.jpg', desc: '2-Large Pizza + 1-F2 Pasta + 1-Zinger Burger + 1.5-Ltr. Drink' },
    { id: 'deal-hungama', name: 'Hungama Deal', category: 'Deals', price: 3500, badge: 'M.P Special', img: 'deal-pizza-feast.jpg', desc: '3-Large Pizza + 1.5-Ltr. Drink' },
    { id: 'deal-birthday', name: 'Birthday Bash Deal', category: 'Deals', price: 5500, badge: 'Party Pack', img: 'platter-combo.jpg', desc: '3-Large Pizza + 3-Zinger Burger + 3-Special F-1 Pasta + 1.5-Ltr. Drink' }
  ];

  var MENU_ITEMS = [
    // Burgers
    { id: 'bg-patty', name: 'Patty Burger', category: 'Burgers', price: 250, img: 'deal-student.jpg', desc: 'Classic seasoned chicken patty burger with fresh salad & sauce.' },
    { id: 'bg-zinger', name: 'Zinger Burger', category: 'Burgers', price: 300, img: 'burger-zinger.jpg', desc: 'Crispy golden fried fillet with lettuce & creamy mayo.' },
    { id: 'bg-chapli', name: 'Chapli Kabab Burger', category: 'Burgers', price: 350, img: 'burger-zinger.jpg', desc: 'Spiced chapli kabab patty served in a toasted bun.' },
    { id: 'bg-mp-patty', name: 'M.P Patty Special Burger', category: 'Burgers', price: 300, img: 'deal-student.jpg', desc: 'House-special upgraded patty burger with signature sauce.' },
    { id: 'bg-mp-zinger', name: 'M.P Zinger Special Burger', category: 'Burgers', price: 350, img: 'burger-zinger.jpg', desc: 'Motu Patlu special crispy zinger stacked with extra flavor.' },
    { id: 'bg-tower', name: 'Tower Burger', category: 'Burgers', price: 500, img: 'burger-zinger.jpg', desc: 'Tall layered crunch burger built for big appetites.' },
    { id: 'bg-double-decker', name: 'Double Decker Burger', category: 'Burgers', price: 550, img: 'burger-zinger.jpg', desc: 'Double stacked crispy fillets with rich sauce & cheese.' },

    // Rolls & Shawarma
    { id: 'rl-pizza-shw', name: 'Pizza Shawarma', category: 'Rolls & Shawarma', price: 180, img: 'deal-zingra.jpg', desc: 'Savory pizza-style chicken filling wrapped in warm pita.' },
    { id: 'rl-zinger-shw', name: 'Zinger Shawarma', category: 'Rolls & Shawarma', price: 250, img: 'deal-zingra.jpg', desc: 'Crispy zinger strips rolled with pickles & garlic sauce.' },
    { id: 'rl-pizza-par', name: 'Pizza Paratha', category: 'Rolls & Shawarma', price: 250, img: 'fries-rolls.jpg', desc: 'Flaky paratha stuffed with pizza-spiced chicken & cheese.' },
    { id: 'rl-zinger-par', name: 'Zinger Paratha', category: 'Rolls & Shawarma', price: 300, img: 'fries-rolls.jpg', desc: 'Golden crispy paratha wrapped around crunchy zinger chicken.' },
    { id: 'rl-kabab-par', name: 'Kabab Paratha Roll', category: 'Rolls & Shawarma', price: 300, img: 'fries-rolls.jpg', desc: 'Juicy seekh kabab rolled in a crisp layered paratha.' },
    { id: 'rl-mp-zinger-par', name: 'M.P Special Zinger Paratha', category: 'Rolls & Shawarma', price: 300, img: 'fries-rolls.jpg', desc: 'Chef-style house zinger paratha roll with special dip.' },
    { id: 'rl-spin-roll', name: 'Spin Roll', category: 'Rolls & Shawarma', price: 400, img: 'platter-combo.jpg', desc: 'Baked tortilla spin roll loaded with spiced chicken & cheese.' },

    // Fried Chicken
    { id: 'fc-nuggets', name: 'Nuggets', category: 'Fried Chicken', img: 'fried-chicken.jpg', desc: 'Golden bite-sized crispy chicken nuggets.', variants: [{ label: '6-Pcs', price: 300 }, { label: '12-Pcs', price: 600 }] },
    { id: 'fc-hot-wings', name: 'Hot Wings', category: 'Fried Chicken', img: 'fried-chicken.jpg', desc: 'Crunchy spiced chicken wings cooked fresh to order.', variants: [{ label: '6-Pcs', price: 350 }, { label: '12-Pcs', price: 650 }] },
    { id: 'fc-baked-wings', name: 'Oven Baked Wings (12-Pcs)', category: 'Fried Chicken', price: 700, img: 'platter-combo.jpg', desc: 'Smoky oven-baked wings glazed in house seasoning.' },
    { id: 'fc-chest', name: 'Crispy Fried Chest (/Pcs)', category: 'Fried Chicken', price: 400, img: 'fried-chicken.jpg', desc: 'Per piece crispy golden fried chicken chest.' },
    { id: 'fc-broast', name: 'Injected Broast', category: 'Fried Chicken', img: 'fried-chicken.jpg', desc: 'Served with Bun, Sauce & Fries.', variants: [{ label: 'Half', price: 1000 }, { label: 'Full', price: 1800 }] },

    // French Fries
    { id: 'fr-regular', name: 'Regular Fries', category: 'French Fries', price: 200, img: 'fries-rolls.jpg', desc: 'Classic golden salted french fries.' },
    { id: 'fr-large', name: 'Large Fries', category: 'French Fries', price: 300, img: 'fries-rolls.jpg', desc: 'Generous sharing portion of crispy fries.' },
    { id: 'fr-mayo', name: 'Mayo French Fries', category: 'French Fries', price: 300, img: 'fries-rolls.jpg', desc: 'Crispy fries drizzled with creamy garlic mayo sauce.' },
    { id: 'fr-loaded', name: 'Loaded Fries', category: 'French Fries', price: 500, img: 'fries-rolls.jpg', desc: 'Fries topped with seasoned chicken, melted cheese & sauces.' },

    // Pastas
    { id: 'ps-macaroni', name: 'Macaroni Pasta', category: 'Pastas', img: 'pasta-baked.jpg', desc: 'Creamy baked macaroni pasta loaded with chicken & herbs.', variants: [{ label: 'F-1', price: 400 }, { label: 'F-2', price: 550 }] },
    { id: 'ps-crunchy', name: 'Crunchy Pasta', category: 'Pastas', img: 'pasta-baked.jpg', desc: 'Rich creamy pasta topped with crispy crunchy chicken bites.', variants: [{ label: 'F-1', price: 450 }, { label: 'F-2', price: 600 }] },
    { id: 'ps-mp-special', name: 'M.P Special Pasta', category: 'Pastas', img: 'pasta-baked.jpg', desc: 'Signature Motu Patlu baked cheese pasta.', variants: [{ label: 'F-1', price: 400 }, { label: 'F-2', price: 550 }] },

    // Special Pizza
    { id: 'sp-special', name: 'Special Pizza', category: 'Special Pizza', img: 'hero-feast.jpg', behariAddon: true, desc: 'Signature house-loaded pizza. Large includes 1000ml Drink.', variants: [{ label: 'Small', price: 500 }, { label: 'Medium', price: 850 }, { label: 'Large + 1000ml Drink', price: 1300 }] },
    { id: 'sp-super-supreme', name: 'Super Supreme', category: 'Special Pizza', img: 'deal-pizza-feast.jpg', behariAddon: true, desc: 'Fully loaded meat, olives, peppers & cheese. Large includes 1000ml Drink.', variants: [{ label: 'Small', price: 500 }, { label: 'Medium', price: 850 }, { label: 'Large + 1000ml Drink', price: 1300 }] },
    { id: 'sp-bonfire', name: 'Bon Fire', category: 'Special Pizza', img: 'hero-feast.jpg', behariAddon: true, desc: 'Fiery spiced chicken topping with jalapeno kick.', variants: [{ label: 'Small', price: 500 }, { label: 'Medium', price: 850 }, { label: 'Large + 1000ml Drink', price: 1300 }] },
    { id: 'sp-malai-botti', name: 'Malai Botti', category: 'Special Pizza', img: 'deal-pizza-feast.jpg', behariAddon: true, desc: 'Creamy tender malai botti chunks over mozzarella cheese.', variants: [{ label: 'Small', price: 500 }, { label: 'Medium', price: 850 }, { label: 'Large + 1000ml Drink', price: 1300 }] },

    // Traditional Flavor Pizza
    { id: 'tp-tikka', name: 'Chicken Tikka', category: 'Traditional Pizza', img: 'deal-pizza-feast.jpg', desc: 'Smoky tikka chicken, onions & mozzarella.', variants: [{ label: 'Small', price: 500 }, { label: 'Medium', price: 850 }, { label: 'Large + 1000ml Drink', price: 1300 }] },
    { id: 'tp-fajita', name: 'Chicken Fajita', category: 'Traditional Pizza', img: 'hero-feast.jpg', desc: 'Seasoned fajita chicken with capsicum & onions.', variants: [{ label: 'Small', price: 500 }, { label: 'Medium', price: 850 }, { label: 'Large + 1000ml Drink', price: 1300 }] },
    { id: 'tp-cheese-lover', name: 'Cheese Lover', category: 'Traditional Pizza', img: 'deal-pizza-feast.jpg', desc: 'Extra layers of rich melted mozzarella cheese.', variants: [{ label: 'Small', price: 500 }, { label: 'Medium', price: 850 }, { label: 'Large + 1000ml Drink', price: 1300 }] },
    { id: 'tp-sicilian', name: 'Fajita Sicilian', category: 'Traditional Pizza', img: 'hero-feast.jpg', desc: 'Zesty Sicilian fajita chicken with jalapenos & herbs.', variants: [{ label: 'Small', price: 500 }, { label: 'Medium', price: 850 }, { label: 'Large + 1000ml Drink', price: 1300 }] },
    { id: 'tp-veggie', name: 'Veggie Lover', category: 'Traditional Pizza', img: 'deal-pizza-feast.jpg', desc: 'Fresh garden vegetables, olives & melted cheese.', variants: [{ label: 'Small', price: 500 }, { label: 'Medium', price: 850 }, { label: 'Large + 1000ml Drink', price: 1300 }] },
    { id: 'tp-supreme', name: 'Chicken Supreme', category: 'Traditional Pizza', img: 'hero-feast.jpg', desc: 'Loaded supreme chicken combo with classic toppings.', variants: [{ label: 'Small', price: 500 }, { label: 'Medium', price: 850 }, { label: 'Large + 1000ml Drink', price: 1300 }] },

    // Stuffed Crust
    { id: 'sc-kabab', name: 'Kabab Stuffer', category: 'Stuffed Crust', img: 'hero-feast.jpg', desc: 'Stuffed crust packed with savory kabab bites & cheese.', variants: [{ label: 'Medium', price: 1200 }, { label: 'Large', price: 1800 }] },
    { id: 'sc-cheese', name: 'Cheese Stuffer', category: 'Stuffed Crust', img: 'deal-pizza-feast.jpg', desc: 'Molten cheese stuffed inside the golden crust.', variants: [{ label: 'Medium', price: 1200 }, { label: 'Large', price: 1800 }] },
    { id: 'sc-chicken-cheese', name: 'Chicken & Cheese', category: 'Stuffed Crust', img: 'hero-feast.jpg', desc: 'Rich chicken & cheese stuffed edge on a loaded base.', variants: [{ label: 'Medium', price: 1200 }, { label: 'Large', price: 1800 }] },

    // Specialty Crusts
    { id: 'spc-crown', name: 'Crown Crust (Large)', category: 'Specialty Crusts', price: 1800, img: 'deal-pizza-feast.jpg', desc: 'Iconic crown-shaped stuffed crust loaded with chicken & sauce.' },
    { id: 'spc-mp-special', name: 'M.P Special — Cheese & Chicken (Large)', category: 'Specialty Crusts', price: 1500, img: 'hero-feast.jpg', desc: 'Signature large Motu Patlu cheese & chicken specialty pizza.' },

    // Platter & Sandwiches
    { id: 'pl-mp-platter', name: 'M.P Special Platter', category: 'Platter & Sandwiches', price: 700, img: 'platter-combo.jpg', desc: '4-Pcs of spin roll, 6-Pcs Oven Baked Wings, Served with Fries & Mayo Dip.' },
    { id: 'sw-mexican', name: 'Mexican Sandwich', category: 'Platter & Sandwiches', price: 500, img: 'club-sandwich.jpg', desc: 'Toasted Mexican-spiced chicken sandwich with fresh veggies.' },
    { id: 'sw-mp-special', name: 'M.P Special Sandwich', category: 'Platter & Sandwiches', price: 550, img: 'club-sandwich.jpg', desc: 'Stacked Motu Patlu house special toasted sandwich.' },
    { id: 'sw-club', name: 'Club Sandwich', category: 'Platter & Sandwiches', price: 300, img: 'club-sandwich.jpg', desc: 'Classic triple-layer grilled club sandwich.' },

    // Beverages
    { id: 'bv-cold-drink', name: 'Cold Drink', category: 'Beverages', img: 'deal-zingra.jpg', desc: 'Chilled soft drink bottle — pick your size.', variants: [{ label: '345 ml', price: 70 }, { label: '500 ml', price: 100 }, { label: '1-Ltr', price: 150 }, { label: '1.5-Ltr', price: 180 }] }
  ];

  var ALL_ITEMS = DEALS.concat(MENU_ITEMS);

  var HIGHLIGHT_REVIEWS = [
    { name: 'Waqas Bashir Jattala', meta: 'Local Guide · 28 reviews · 1 photo · 6 years ago', text: 'Good Quality Pizza' },
    { name: 'Afzal Wallahra', meta: 'Local Guide · 407 reviews · 90 photos · 2 years ago', text: 'Tasty food' },
    { name: 'Waqas Khan', meta: 'Local Guide · 7 reviews · 205 photos · 5 years ago', text: 'Perfect for us' },
    { name: 'Imran Imran', meta: '6 reviews · 1 photo · 4 years ago', text: 'Vip' },
    { name: 'Rana Zohaib', meta: '1 review · 4 years ago', text: 'Nice pizza' },
    { name: 'Ghazanfar Abbas', meta: 'Local Guide · 41 reviews · 5 years ago', text: 'Good' },
    { name: 'Tariq M Bajwa (Successfulbajwa)', meta: '107 reviews · 3 years ago', text: 'Recommended on Google' }
  ];

  var OTHER_REVIEWERS = [
    { name: 'Ahmad Ra', meta: 'a year ago' },
    { name: 'M Noman', meta: '5 photos · a year ago' },
    { name: 'Adil Attari', meta: '1 review · 2 photos · 2 years ago' },
    { name: 'Yousaf Jamil', meta: 'Local Guide · 80 reviews · 18 photos · 3 years ago' },
    { name: 'Usman Sarwar', meta: 'Local Guide · 4 reviews · 5 photos · 4 years ago' },
    { name: 'muhammad adnan', meta: 'Local Guide · 8 reviews · 64 photos · 4 years ago' },
    { name: 'Bilal Asif', meta: 'Local Guide · 105 reviews · 574 photos · 5 years ago' },
    { name: 'Sundas Bukhari', meta: '1 review · 5 years ago' },
    { name: 'Healthy Plate By SM', meta: '1 review · 6 years ago' }
  ];

  function genTicket() { return '#MP-' + (1000 + Math.floor(Math.random() * 8999)); }
  function loadJson(k, fb) { try { var r = localStorage.getItem(k); return r ? JSON.parse(r) : fb; } catch (e) { return fb; } }
  function saveJson(k, v) { try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) {} }
  function pkr(n) { return 'Rs. ' + Number(n).toLocaleString('en-PK'); }
  function escapeHtml(s) { return String(s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); }
  function findItem(id) { for (var i = 0; i < ALL_ITEMS.length; i++) if (ALL_ITEMS[i].id === id) return ALL_ITEMS[i]; return null; }
  function countInCartByItemId(id) {
    var t = 0;
    for (var i = 0; i < state.cart.length; i++) {
      if (state.cart[i].key === id || state.cart[i].key.indexOf(id + '|') === 0) t += state.cart[i].qty;
    }
    return t;
  }

  var state = {
    activeCategory: 'All',
    searchQuery: '',
    sortBy: 'default',
    budgetMax: 'all',
    people: 2,
    fulfillment: 'Home Delivery',
    ticketId: genTicket(),
    cart: loadJson(CART_KEY, []),
    favorites: loadJson(FAV_KEY, []),
    selectedVariants: {},
    behariSelected: {},
    modalItem: null,
    modalQty: 1,
    modalVariantIdx: 0,
    modalBehari: false
  };

  // DOM refs
  var dealsGrid = document.getElementById('dealsGrid');
  var budgetResults = document.getElementById('budgetResults');
  var peopleCount = document.getElementById('peopleCount');
  var categoryPills = document.getElementById('categoryPills');
  var menuContainer = document.getElementById('menuContainer');
  var resultsMeta = document.getElementById('resultsMeta');
  var menuSearch = document.getElementById('menuSearch');
  var clearSearchBtn = document.getElementById('clearSearchBtn');
  var sortSelect = document.getElementById('sortSelect');
  var reviewsGrid = document.getElementById('reviewsGrid');
  var reviewerChips = document.getElementById('reviewerChips');

  // Detail Modal refs
  var detailBackdrop = document.getElementById('detailBackdrop');
  var detailModal = document.getElementById('detailModal');
  var closeDetailBtn = document.getElementById('closeDetailBtn');
  var dmImg = document.getElementById('dmImg');
  var dmBadge = document.getElementById('dmBadge');
  var dmCat = document.getElementById('dmCat');
  var dmTitle = document.getElementById('dmTitle');
  var dmDesc = document.getElementById('dmDesc');
  var dmFavBtn = document.getElementById('dmFavBtn');
  var dmIncludedWrap = document.getElementById('dmIncludedWrap');
  var dmIncludedList = document.getElementById('dmIncludedList');
  var dmVariantsWrap = document.getElementById('dmVariantsWrap');
  var dmVariants = document.getElementById('dmVariants');
  var dmBehariWrap = document.getElementById('dmBehariWrap');
  var dmBehariCheck = document.getElementById('dmBehariCheck');
  var dmQtyMinus = document.getElementById('dmQtyMinus');
  var dmQtyPlus = document.getElementById('dmQtyPlus');
  var dmQtyVal = document.getElementById('dmQtyVal');
  var dmAddBtn = document.getElementById('dmAddBtn');
  var dmDirectWaBtn = document.getElementById('dmDirectWaBtn');

  // Cart Drawer refs
  var openCartBtn = document.getElementById('openCartBtn');
  var mobileNavCartBtn = document.getElementById('mobileNavCartBtn');
  var closeCartBtn = document.getElementById('closeCartBtn');
  var cartBackdrop = document.getElementById('cartBackdrop');
  var cartDrawer = document.getElementById('cartDrawer');
  var cartItemsEl = document.getElementById('cartItems');
  var cartCountEl = document.getElementById('cartCount');
  var mobileNavBadge = document.getElementById('mobileNavBadge');
  var mobileNavCartLabel = document.getElementById('mobileNavCartLabel');
  var cartSubtotalEl = document.getElementById('cartSubtotal');
  var ticketIdEl = document.getElementById('ticketId');
  var custName = document.getElementById('custName');
  var payMethod = document.getElementById('payMethod');
  var custAddress = document.getElementById('custAddress');
  var custNotes = document.getElementById('custNotes');
  var reorderHeroBtn = document.getElementById('reorderHeroBtn');
  var toastEl = document.getElementById('toast');
  var toastTimer = null;

  function showToast(msg) {
    toastEl.textContent = msg;
    toastEl.hidden = false;
    if (toastTimer) clearTimeout(toastTimer);
    toastTimer = setTimeout(function () { toastEl.hidden = true; }, 2200);
  }

  function copyText(text, msg) {
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(text).then(function () { showToast(msg || 'Copied!'); }).catch(function () { fallbackCopy(text, msg); });
    } else { fallbackCopy(text, msg); }
  }
  function fallbackCopy(text, msg) {
    var ta = document.createElement('textarea'); ta.value = text; ta.style.position = 'fixed'; ta.style.opacity = '0';
    document.body.appendChild(ta); ta.select();
    try { document.execCommand('copy'); } catch (e) {}
    document.body.removeChild(ta);
    showToast(msg || 'Copied!');
  }

  // Modal Open/Close
  function getModalPrice() {
    var it = state.modalItem;
    if (!it) return 0;
    var base = it.variants ? it.variants[state.modalVariantIdx].price : it.price;
    return base + (it.behariAddon && state.modalBehari ? 100 : 0);
  }

  function updateModalUI() {
    var it = state.modalItem;
    if (!it) return;
    dmQtyVal.textContent = String(state.modalQty);
    var unit = getModalPrice();
    dmAddBtn.textContent = 'Add ' + state.modalQty + ' to Order • ' + pkr(unit * state.modalQty);

    var isFav = state.favorites.indexOf(it.id) !== -1;
    dmFavBtn.classList.toggle('active', isFav);

    if (it.variants && it.variants.length) {
      dmVariants.innerHTML = '';
      it.variants.forEach(function (v, idx) {
        var b = document.createElement('button');
        b.type = 'button';
        b.className = 'v-btn' + (idx === state.modalVariantIdx ? ' active' : '');
        b.textContent = v.label + ' • ' + v.price;
        b.addEventListener('click', function () {
          state.modalVariantIdx = idx;
          state.selectedVariants[it.id] = idx;
          updateModalUI();
        });
        dmVariants.appendChild(b);
      });
    }
  }

  function openDetailModal(itemId) {
    var it = findItem(itemId);
    if (!it) return;
    state.modalItem = it;
    state.modalQty = 1;
    state.modalVariantIdx = state.selectedVariants[it.id] || 0;
    state.modalBehari = !!state.behariSelected[it.id];

    dmImg.src = it.img || 'hero-feast.jpg';
    dmImg.alt = it.name;
    dmBadge.textContent = it.badge || it.category;
    dmCat.textContent = it.category;
    dmTitle.textContent = it.name;
    dmDesc.textContent = it.desc || '';

    // Deal Breakdown List
    if (it.category === 'Deals' && it.desc) {
      dmIncludedWrap.hidden = false;
      dmIncludedList.innerHTML = '';
      it.desc.split('+').forEach(function (part) {
        var li = document.createElement('li');
        li.innerHTML = CHECK_SVG + '<span>' + escapeHtml(part.trim()) + '</span>';
        dmIncludedList.appendChild(li);
      });
    } else {
      dmIncludedWrap.hidden = true;
    }

    dmVariantsWrap.hidden = !(it.variants && it.variants.length);
    dmBehariWrap.hidden = !it.behariAddon;
    dmBehariCheck.checked = state.modalBehari;

    updateModalUI();
    detailBackdrop.hidden = false;
    detailModal.hidden = false;
    // force reflow for smooth animation
    void detailModal.offsetWidth;
    detailBackdrop.classList.add('is-open');
    detailModal.classList.add('is-open');
    document.body.style.overflow = 'hidden';
  }

  function closeDetailModal() {
    detailBackdrop.classList.remove('is-open');
    detailModal.classList.remove('is-open');
    setTimeout(function () {
      if (!detailModal.classList.contains('is-open')) {
        detailBackdrop.hidden = true;
        detailModal.hidden = true;
      }
    }, 220);
    if (!cartDrawer.classList.contains('is-open')) {
      document.body.style.overflow = '';
    }
  }

  // Cart Drawer Open/Close
  function openCart() {
    closeDetailModal();
    ticketIdEl.textContent = state.ticketId;
    cartBackdrop.hidden = false;
    cartDrawer.hidden = false;
    cartBackdrop.classList.add('is-open');
    cartDrawer.classList.add('is-open');
    openCartBtn.setAttribute('aria-expanded', 'true');
    document.body.style.overflow = 'hidden';
  }

  function closeCart() {
    cartBackdrop.classList.remove('is-open');
    cartDrawer.classList.remove('is-open');
    cartBackdrop.hidden = true;
    cartDrawer.hidden = true;
    openCartBtn.setAttribute('aria-expanded', 'false');
    document.body.style.overflow = '';
  }

  function addToCart(entry, qtyToAdd) {
    var addQty = qtyToAdd || 1;
    var found = null;
    for (var i = 0; i < state.cart.length; i++) {
      if (state.cart[i].key === entry.key) { found = state.cart[i]; break; }
    }
    if (found) found.qty += addQty;
    else state.cart.push({ key: entry.key, name: entry.name, variant: entry.variant || '', price: entry.price, qty: addQty });
    saveJson(CART_KEY, state.cart);
    renderAllCards();
    renderCart();
    showToast('Added ' + addQty + 'x ' + entry.name);
  }

  function updateQty(key, delta) {
    for (var i = 0; i < state.cart.length; i++) {
      if (state.cart[i].key === key) {
        state.cart[i].qty += delta;
        if (state.cart[i].qty <= 0) state.cart.splice(i, 1);
        break;
      }
    }
    saveJson(CART_KEY, state.cart);
    renderAllCards();
    renderCart();
  }

  function toggleFavorite(itemId) {
    var idx = state.favorites.indexOf(itemId);
    if (idx === -1) { state.favorites.push(itemId); showToast('Saved to Favorites'); }
    else { state.favorites.splice(idx, 1); showToast('Removed from Favorites'); }
    saveJson(FAV_KEY, state.favorites);
    renderCategoryPills();
    renderAllCards();
    if (state.modalItem && state.modalItem.id === itemId) updateModalUI();
  }

  function cartTotals() {
    var c = 0, t = 0;
    state.cart.forEach(function (x) { c += x.qty; t += x.price * x.qty; });
    return { count: c, total: t };
  }

  // Reusable Photo-Rich Card Builder
  function buildFoodCard(item, opts) {
    opts = opts || {};
    var isDeal = item.category === 'Deals';
    var card = document.createElement('article');
    card.className = 'food-card' + (isDeal ? ' is-deal' : '');

    var vIdx = state.selectedVariants[item.id] || 0;
    var basePrice = item.variants ? item.variants[vIdx].price : item.price;
    var vLabel = item.variants ? item.variants[vIdx].label : (isDeal ? 'Combo Deal' : '');
    var behariOn = !!state.behariSelected[item.id];
    var finalPrice = basePrice + (item.behariAddon && behariOn ? 100 : 0);
    var isFav = state.favorites.indexOf(item.id) !== -1;
    var inCart = countInCartByItemId(item.id);

    var media = document.createElement('div');
    media.className = 'fc-media';
    var img = document.createElement('img');
    img.src = item.img || 'hero-feast.jpg';
    img.alt = item.name;
    img.loading = 'lazy';
    media.appendChild(img);

    if (item.badge) {
      var badge = document.createElement('span');
      badge.className = 'fc-badge';
      badge.textContent = item.badge;
      media.appendChild(badge);
    }

    var favBtn = document.createElement('button');
    favBtn.type = 'button';
    favBtn.className = 'fav-btn' + (isFav ? ' active' : '');
    favBtn.setAttribute('aria-label', isFav ? 'Remove from favorites' : 'Save to favorites');
    favBtn.innerHTML = HEART_SVG;
    favBtn.addEventListener('click', function (e) { e.stopPropagation(); toggleFavorite(item.id); });
    media.appendChild(favBtn);

    if (inCart > 0) {
      var cp = document.createElement('span');
      cp.className = 'fc-cart-pill';
      cp.textContent = 'In Cart: ' + inCart;
      media.appendChild(cp);
    }

    var hint = document.createElement('span');
    hint.className = 'fc-expand-hint';
    hint.textContent = 'View Details';
    media.appendChild(hint);

    var body = document.createElement('div');
    body.className = 'fc-body';

    var top = document.createElement('div');
    var h = document.createElement('h3');
    h.className = 'fc-title';
    h.textContent = item.name;
    var p = document.createElement('p');
    p.className = 'fc-desc';
    p.textContent = item.desc || '';
    top.appendChild(h);
    top.appendChild(p);

    if (opts.perPerson) {
      var pp = document.createElement('span');
      pp.className = 'per-person';
      pp.textContent = '~' + pkr(Math.round(finalPrice / state.people)) + ' / person (' + state.people + ' eating)';
      top.appendChild(pp);
    }

    if (item.variants && item.variants.length) {
      var vr = document.createElement('div');
      vr.className = 'variant-row';
      item.variants.forEach(function (v, idx) {
        var vb = document.createElement('button');
        vb.type = 'button';
        vb.className = 'v-btn' + (idx === vIdx ? ' active' : '');
        vb.textContent = v.label + ' • ' + v.price;
        vb.addEventListener('click', function (e) {
          e.stopPropagation();
          state.selectedVariants[item.id] = idx;
          renderMenu();
        });
        vr.appendChild(vb);
      });
      top.appendChild(vr);
    }

    var foot = document.createElement('div');
    foot.className = 'card-foot';
    var price = document.createElement('span');
    price.className = 'price-pill';
    price.textContent = pkr(finalPrice);

    var addBtn = document.createElement('button');
    addBtn.type = 'button';
    addBtn.className = 'add-btn';
    addBtn.textContent = '+ Add';
    addBtn.addEventListener('click', function (e) {
      e.stopPropagation();
      var parts = [];
      if (vLabel) parts.push(vLabel);
      if (item.behariAddon && behariOn) parts.push('Behari Kabab');
      var fullVar = parts.join(' + ');
      addToCart({ key: item.id + '|' + fullVar, name: item.name, variant: fullVar, price: finalPrice }, 1);
    });

    foot.appendChild(price);
    foot.appendChild(addBtn);
    body.appendChild(top);
    body.appendChild(foot);

    card.appendChild(media);
    card.appendChild(body);
    card.addEventListener('click', function () { openDetailModal(item.id); });
    return card;
  }

  function renderBudgetFinder() {
    peopleCount.textContent = String(state.people);
    var max = state.budgetMax === 'all' ? Infinity : Number(state.budgetMax);
    var matches = DEALS.filter(function (d) { return d.price <= max; });
    budgetResults.innerHTML = '';
    if (!matches.length) {
      budgetResults.innerHTML = '<div class="empty-state">No deals under that budget. Try a higher range!</div>';
      return;
    }
    matches.slice(0, 6).forEach(function (d) {
      budgetResults.appendChild(buildFoodCard(d, { perPerson: true }));
    });
  }

  function renderDeals() {
    dealsGrid.innerHTML = '';
    DEALS.forEach(function (d) { dealsGrid.appendChild(buildFoodCard(d)); });
  }

  function renderCategoryPills() {
    categoryPills.innerHTML = '';
    CATEGORY_ORDER.forEach(function (cat) {
      var btn = document.createElement('button');
      btn.type = 'button'; btn.role = 'tab';
      btn.className = 'cat-pill' + (state.activeCategory === cat ? ' active' : '');
      btn.setAttribute('aria-selected', state.activeCategory === cat ? 'true' : 'false');
      btn.textContent = cat === 'Favorites' ? 'Favorites (' + state.favorites.length + ')' : cat;
      btn.addEventListener('click', function () {
        state.activeCategory = cat;
        renderCategoryPills();
        renderMenu();
      });
      categoryPills.appendChild(btn);
    });
  }

  function renderMenu() {
    var q = state.searchQuery.trim().toLowerCase();
    var filtered = ALL_ITEMS.filter(function (item) {
      if (state.activeCategory === 'Favorites' && state.favorites.indexOf(item.id) === -1) return false;
      if (state.activeCategory !== 'All' && state.activeCategory !== 'Favorites' && item.category !== state.activeCategory) return false;
      if (!q) return true;
      return item.name.toLowerCase().indexOf(q) !== -1 ||
             item.category.toLowerCase().indexOf(q) !== -1 ||
             (item.desc && item.desc.toLowerCase().indexOf(q) !== -1);
    });

    if (state.sortBy === 'low') filtered.sort(function (a, b) { return (a.variants ? a.variants[0].price : a.price) - (b.variants ? b.variants[0].price : b.price); });
    if (state.sortBy === 'high') filtered.sort(function (a, b) { return (b.variants ? b.variants[0].price : b.price) - (a.variants ? a.variants[0].price : a.price); });

    resultsMeta.textContent = 'Showing ' + filtered.length + ' item' + (filtered.length === 1 ? '' : 's') +
      (state.activeCategory !== 'All' ? ' in ' + state.activeCategory : '') +
      (q ? ' for "' + state.searchQuery.trim() + '"' : '');

    menuContainer.innerHTML = '';
    if (!filtered.length) {
      menuContainer.innerHTML = '<div class="empty-state"><strong>No matching items found.</strong><p>Tap a heart icon to save favorites or search another keyword.</p></div>';
      return;
    }

    if (state.sortBy !== 'default' || state.activeCategory === 'Favorites') {
      var flat = document.createElement('div'); flat.className = 'menu-grid';
      filtered.forEach(function (it) { flat.appendChild(buildFoodCard(it)); });
      menuContainer.appendChild(flat);
      return;
    }

    var grouped = {};
    filtered.forEach(function (it) { if (!grouped[it.category]) grouped[it.category] = []; grouped[it.category].push(it); });
    CATEGORY_ORDER.forEach(function (cat) {
      if (cat === 'All' || cat === 'Favorites' || !grouped[cat]) return;
      var sec = document.createElement('div'); sec.className = 'menu-group';
      var head = document.createElement('div'); head.className = 'menu-group-head';
      var h3 = document.createElement('h3'); h3.textContent = cat; head.appendChild(h3);
      if (CATEGORY_NOTES[cat]) { var n = document.createElement('span'); n.className = 'menu-group-note'; n.textContent = CATEGORY_NOTES[cat]; head.appendChild(n); }
      var grid = document.createElement('div'); grid.className = 'menu-grid';
      grouped[cat].forEach(function (it) { grid.appendChild(buildFoodCard(it)); });
      sec.appendChild(head); sec.appendChild(grid);
      menuContainer.appendChild(sec);
    });
  }

  function renderAllCards() {
    renderBudgetFinder();
    renderDeals();
    renderMenu();
  }

  function renderReviews() {
    reviewsGrid.innerHTML = '';
    HIGHLIGHT_REVIEWS.forEach(function (r) {
      var card = document.createElement('article'); card.className = 'review-card';
      card.innerHTML = '<p class="review-quote">&ldquo;' + escapeHtml(r.text) + '&rdquo;</p>' +
        '<div class="review-author"><strong>' + escapeHtml(r.name) + '</strong><span>' + escapeHtml(r.meta) + '</span></div>';
      reviewsGrid.appendChild(card);
    });
    reviewerChips.innerHTML = '';
    OTHER_REVIEWERS.forEach(function (r) {
      var chip = document.createElement('span'); chip.className = 'r-chip';
      chip.innerHTML = '<strong>' + escapeHtml(r.name) + '</strong> &bull; ' + escapeHtml(r.meta);
      reviewerChips.appendChild(chip);
    });
  }

  function renderCart() {
    var t = cartTotals();
    cartCountEl.textContent = String(t.count);
    cartSubtotalEl.textContent = pkr(t.total);
    if (t.count > 0) {
      mobileNavBadge.textContent = String(t.count); mobileNavBadge.hidden = false;
      mobileNavCartLabel.textContent = pkr(t.total);
    } else {
      mobileNavBadge.hidden = true; mobileNavCartLabel.textContent = 'Cart';
    }
    cartItemsEl.innerHTML = '';
    if (!state.cart.length) {
      cartItemsEl.innerHTML = '<div class="cart-empty"><strong>Your order slip is empty</strong><p>Tap any item or deal to add it and send your order to WhatsApp.</p></div>';
      return;
    }
    state.cart.forEach(function (entry) {
      var row = document.createElement('div'); row.className = 'cart-row';
      var info = document.createElement('div');
      var st = document.createElement('strong'); st.textContent = entry.name; info.appendChild(st);
      if (entry.variant) { var cv = document.createElement('span'); cv.className = 'cvar'; cv.textContent = entry.variant; info.appendChild(cv); }
      var cp = document.createElement('span'); cp.className = 'cprice';
      cp.textContent = pkr(entry.price) + ' × ' + entry.qty + ' = ' + pkr(entry.price * entry.qty);
      info.appendChild(cp);

      var qb = document.createElement('div'); qb.className = 'qty-box';
      var minus = document.createElement('button'); minus.type = 'button'; minus.className = 'qbtn'; minus.textContent = '−';
      minus.addEventListener('click', function () { updateQty(entry.key, -1); });
      var val = document.createElement('strong'); val.textContent = String(entry.qty);
      var plus = document.createElement('button'); plus.type = 'button'; plus.className = 'qbtn'; plus.textContent = '+';
      plus.addEventListener('click', function () { updateQty(entry.key, 1); });
      qb.appendChild(minus); qb.appendChild(val); qb.appendChild(plus);
      row.appendChild(info); row.appendChild(qb);
      cartItemsEl.appendChild(row);
    });
  }

  function buildOrderSlip() {
    var t = cartTotals();
    var lines = ['MOTU PATLU — ORDER SLIP ' + state.ticketId, 'Type: ' + state.fulfillment, 'Payment: ' + payMethod.value, '------------------------'];
    state.cart.forEach(function (c, i) {
      lines.push((i + 1) + '. ' + c.qty + 'x ' + c.name + (c.variant ? ' (' + c.variant + ')' : '') + ' = ' + pkr(c.price * c.qty));
    });
    lines.push('------------------------', 'Estimated Subtotal: ' + pkr(t.total));
    if (custName.value.trim()) lines.push('Name: ' + custName.value.trim());
    if (custAddress.value.trim()) lines.push((state.fulfillment === 'Home Delivery' ? 'Address: ' : 'Pickup Time: ') + custAddress.value.trim());
    if (custNotes.value.trim()) lines.push('Notes: ' + custNotes.value.trim());
    lines.push('', 'Please confirm order & timing. JazakAllah!');
    return lines.join('\n');
  }

  function checkReorderBtn() {
    var last = loadJson(LAST_ORDER_KEY, null);
    reorderHeroBtn.hidden = !(Array.isArray(last) && last.length > 0);
  }

  // Modal Events
  closeDetailBtn.addEventListener('click', closeDetailModal);
  detailBackdrop.addEventListener('click', closeDetailModal);
  dmFavBtn.addEventListener('click', function () { if (state.modalItem) toggleFavorite(state.modalItem.id); });
  dmBehariCheck.addEventListener('change', function () {
    state.modalBehari = dmBehariCheck.checked;
    if (state.modalItem) state.behariSelected[state.modalItem.id] = state.modalBehari;
    updateModalUI();
  });
  dmQtyMinus.addEventListener('click', function () { if (state.modalQty > 1) { state.modalQty -= 1; updateModalUI(); } });
  dmQtyPlus.addEventListener('click', function () { if (state.modalQty < 20) { state.modalQty += 1; updateModalUI(); } });
  dmAddBtn.addEventListener('click', function () {
    var it = state.modalItem;
    if (!it) return;
    var vLabel = it.variants ? it.variants[state.modalVariantIdx].label : (it.category === 'Deals' ? 'Combo Deal' : '');
    var parts = [];
    if (vLabel) parts.push(vLabel);
    if (it.behariAddon && state.modalBehari) parts.push('Behari Kabab');
    var fullVar = parts.join(' + ');
    addToCart({ key: it.id + '|' + fullVar, name: it.name, variant: fullVar, price: getModalPrice() }, state.modalQty);
    closeDetailModal();
  });
  dmDirectWaBtn.addEventListener('click', function () {
    var it = state.modalItem;
    if (!it) return;
    var vLabel = it.variants ? it.variants[state.modalVariantIdx].label : (it.category === 'Deals' ? 'Combo Deal' : '');
    var parts = [];
    if (vLabel) parts.push(vLabel);
    if (it.behariAddon && state.modalBehari) parts.push('Behari Kabab');
    var fullVar = parts.join(' + ');
    var unit = getModalPrice();
    var msg = 'MOTU PATLU — QUICK ORDER\n' + state.modalQty + 'x ' + it.name + (fullVar ? ' (' + fullVar + ')' : '') + ' — ' + pkr(unit * state.modalQty) + '\nPlease confirm delivery!';
    window.open('https://wa.me/' + DELIVERY_WHATSAPP + '?text=' + encodeURIComponent(msg), '_blank', 'noopener,noreferrer');
  });

  // Hero Floating Deal Click
  var heroDeal = document.querySelector('[data-open-id]');
  if (heroDeal) {
    heroDeal.addEventListener('click', function () { openDetailModal(this.getAttribute('data-open-id')); });
  }
  var quickBtns = document.querySelectorAll('[data-quick-deal]');
  for (var q = 0; q < quickBtns.length; q++) {
    quickBtns[q].addEventListener('click', function (e) {
      e.stopPropagation();
      var deal = findItem(this.getAttribute('data-quick-deal'));
      if (deal) addToCart({ key: deal.id, name: deal.name, variant: 'Combo Deal', price: deal.price }, 1);
    });
  }

  // Cart & Global Events
  openCartBtn.addEventListener('click', openCart);
  mobileNavCartBtn.addEventListener('click', openCart);
  closeCartBtn.addEventListener('click', closeCart);
  cartBackdrop.addEventListener('click', closeCart);
  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape') {
      if (detailModal.classList.contains('is-open')) closeDetailModal();
      if (cartDrawer.classList.contains('is-open')) closeCart();
    }
  });

  menuSearch.addEventListener('input', function () { state.searchQuery = menuSearch.value; clearSearchBtn.hidden = !state.searchQuery; renderMenu(); });
  clearSearchBtn.addEventListener('click', function () { menuSearch.value = ''; state.searchQuery = ''; clearSearchBtn.hidden = true; renderMenu(); menuSearch.focus(); });
  sortSelect.addEventListener('change', function () { state.sortBy = sortSelect.value; renderMenu(); });

  var ftBtns = document.querySelectorAll('.ft-btn');
  for (var i = 0; i < ftBtns.length; i++) {
    ftBtns[i].addEventListener('click', function () {
      for (var j = 0; j < ftBtns.length; j++) ftBtns[j].classList.remove('active');
      this.classList.add('active');
      state.fulfillment = this.getAttribute('data-mode');
      custAddress.placeholder = state.fulfillment === 'Home Delivery' ? 'Delivery Address / Street / Landmark' : 'Pickup time (e.g. in 25 mins)';
    });
  }

  document.getElementById('sendWhatsappBtn').addEventListener('click', function () {
    if (!state.cart.length) { showToast('Add items to your cart first.'); return; }
    saveJson(LAST_ORDER_KEY, state.cart); checkReorderBtn();
    var slip = buildOrderSlip();
    state.ticketId = genTicket(); ticketIdEl.textContent = state.ticketId;
    window.open('https://wa.me/' + DELIVERY_WHATSAPP + '?text=' + encodeURIComponent(slip), '_blank', 'noopener,noreferrer');
  });
  document.getElementById('copyOrderBtn').addEventListener('click', function () {
    if (!state.cart.length) { showToast('Cart is empty.'); return; }
    copyText(buildOrderSlip(), 'Order slip copied!');
  });
  document.getElementById('clearCartBtn').addEventListener('click', function () {
    state.cart = []; saveJson(CART_KEY, state.cart); renderAllCards(); renderCart(); showToast('Cart cleared.');
  });
  reorderHeroBtn.addEventListener('click', function () {
    var last = loadJson(LAST_ORDER_KEY, null);
    if (Array.isArray(last) && last.length) {
      state.cart = last.slice(); saveJson(CART_KEY, state.cart); renderAllCards(); renderCart(); openCart(); showToast('Last order loaded!');
    }
  });

  var catTiles = document.querySelectorAll('[data-jump-cat]');
  for (var k = 0; k < catTiles.length; k++) {
    catTiles[k].addEventListener('click', function () {
      state.activeCategory = this.getAttribute('data-jump-cat');
      state.searchQuery = ''; menuSearch.value = ''; clearSearchBtn.hidden = true;
      renderCategoryPills(); renderMenu();
      var el = document.getElementById('menu'); if (el) el.scrollIntoView({ behavior: 'smooth' });
    });
  }

  document.getElementById('peopleMinus').addEventListener('click', function () { if (state.people > 1) { state.people -= 1; renderBudgetFinder(); } });
  document.getElementById('peoplePlus').addEventListener('click', function () { if (state.people < 15) { state.people += 1; renderBudgetFinder(); } });
  var bPills = document.querySelectorAll('.budget-pill');
  for (var b = 0; b < bPills.length; b++) {
    bPills[b].addEventListener('click', function () {
      for (var j = 0; j < bPills.length; j++) bPills[j].classList.remove('active');
      this.classList.add('active'); state.budgetMax = this.getAttribute('data-budget'); renderBudgetFinder();
    });
  }

  var copyChips = document.querySelectorAll('[data-copy]');
  for (var c = 0; c < copyChips.length; c++) copyChips[c].addEventListener('click', function () { copyText(this.getAttribute('data-copy'), 'Copied!'); });

  document.getElementById('shareMenuBtn').addEventListener('click', function () {
    var msg = 'Order online from Motu Patlu — Pizza Corner & Fried Chicken!\nDelivery: 0342-7799332 | Location: https://share.google/kRhfAjRZ3ypCwH3FT\nMenu: ' + window.location.href;
    window.open('https://wa.me/?text=' + encodeURIComponent(msg), '_blank', 'noopener,noreferrer');
  });

  document.getElementById('feedbackForm').addEventListener('submit', function (e) {
    e.preventDefault();
    var name = document.getElementById('fbName').value.trim();
    var type = document.getElementById('fbType').value;
    var message = document.getElementById('fbMessage').value.trim();
    if (!message) { showToast('Please write your message first.'); return; }
    var text = 'MOTU PATLU — ' + type.toUpperCase() + '\n' + (name ? 'From: ' + name + '\n' : '') + 'Message: ' + message;
    window.open('https://wa.me/' + FEEDBACK_WHATSAPP + '?text=' + encodeURIComponent(text), '_blank', 'noopener,noreferrer');
    this.reset(); showToast('Opening WhatsApp feedback chat...');
  });

  var yearNow = document.getElementById('yearNow'); if (yearNow) yearNow.textContent = String(new Date().getFullYear());

  // Safe initial state
  closeCart();
  renderAllCards();
  renderReviews();
  renderCategoryPills();
  renderCart();
  checkReorderBtn();
})();
