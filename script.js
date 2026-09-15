// ---------- MENU DATA ----------
const MENU = {
  golgappe: [
    {id:'golgappa', name:'Golgappa', desc:'6 crispy puris filled with spicy, tangy pani', price:30, img:'golgappe.jpg'},
    {id:'suji-golgappa', name:'Suji Golgappa', desc:'5 crunchy semolina puris with tangy pani', price:30, img:'suji-golgappe.jpg'},
    {id:'dahi-golgappe', name:'Dahi Golgappe', desc:'7 puris topped with creamy dahi & chutneys', price:60, img:'golgappe.jpg'},
  ],
  chaat: [
    {id:'dahi-bhalla', name:'Dahi Bhalla', desc:'Soft lentil dumplings soaked in curd & chutneys', price:60, img:'dahi-bhalla.jpg'},
    {id:'papdi-chaat', name:'Papdi Chaat', desc:'Crisp papdi loaded with curd, chutneys & sev', price:50, img:'papdi-chaat.jpg'},
    {id:'sukhi-puri', name:'Sukhi Puri', desc:'Dry puri chaat with tangy masala & sev', price:50, img:'suji-golgappe.jpg'},
    {id:'aloo-chaat', name:'Aloo Chaat', desc:'Crispy fried potatoes tossed in spicy masala', price:60, img:'aloo-chaat.jpg'},
    {id:'aloo-tikki', name:'Aloo Tikki', desc:'Golden pan-fried potato patties with chutney', price:60, img:'aloo-tikki.jpg'},
  ],
  burgers: [
    {id:'veg-mayo-burger', name:'Veg Mayonnaise Burger', desc:'Loaded veg patty with creamy mayo & veggies', price:30, img:'veg-mayo-burger.jpg'},
    {id:'desi-burger', name:'Desi Burger', desc:'Spiced veg patty, Indian street-style burger', price:30, img:'desi-burger.jpg'},
    {id:'tandoori-burger', name:'Tandoori Burger', desc:'Smoky tandoori veg patty with fresh veggies', price:40, img:'tandoori-burger.jpg'},
    {id:'cheese-burger', name:'Cheese Burger', desc:'Classic veg burger loaded with melted cheese', price:60, img:'cheese-slice-burger.jpg'},
    {id:'cheese-slice-burger', name:'Cheese Slice Burger', desc:'Veg patty topped with a gooey cheese slice', price:60, img:'cheese-slice-burger.jpg'},
  ],
  fastfood: [
    {id:'vada-pav', name:'Vada Pav', desc:'Spiced potato vada in a soft pav with chutneys', price:40, img:'vada-pav.jpg'},
    {id:'dabeli', name:'Dabeli', desc:'Sweet & spicy potato filling in a masala pav', price:40, img:'dabeli.jpg'},
    {id:'chowmein', name:'Chowmein', desc:'Stir-fried noodles tossed with veggies & spices', price:30, img:'chowmein.jpg', variants:[{label:'Half',price:30},{label:'Full',price:60}]},
    {id:'pav-bhaji', name:'Pav Bhaji', desc:'Buttery mashed veggie bhaji with soft pav', price:60, img:'pav-bhaji.jpg'},
    {id:'bread-pakoda', name:'Bread Pakoda', desc:'Crispy stuffed bread fritters, deep fried fresh', price:20, img:'bread-pakora.jpg'},
  ],
  others: []
};

const WHATSAPP_NUMBER = '919899242643';

// ---------- CART STATE ----------
// cart key = itemId or itemId__variantLabel
let cart = {};
try { cart = JSON.parse(localStorage.getItem('oyeeHoyeeCart') || '{}'); } catch(e) { cart = {}; }
function saveCart(){ try { localStorage.setItem('oyeeHoyeeCart', JSON.stringify(cart)); } catch(e) {} }

function cartKey(item, variant){ return variant ? `${item.id}__${variant.label}` : item.id; }

function findMenuItemById(id){
  for(const cat in MENU){ const f = MENU[cat].find(i=>i.id===id); if(f) return f; }
  return null;
}

function addToCart(item, variant){
  const key = cartKey(item, variant);
  if(!cart[key]){
    cart[key] = {
      id:item.id, name: variant ? `${item.name} (${variant.label})` : item.name,
      price: variant ? variant.price : item.price,
      img: item.img, qty: 0
    };
  }
  cart[key].qty++;
  saveCart();
  renderAll();
}
function changeQty(key, delta){
  if(!cart[key]) return;
  cart[key].qty += delta;
  if(cart[key].qty <= 0) delete cart[key];
  saveCart();
  renderAll();
}
function removeFromCart(key){ delete cart[key]; saveCart(); renderAll(); }

function cartTotals(){
  let count=0, total=0;
  Object.values(cart).forEach(l=>{ count+=l.qty; total+=l.qty*l.price; });
  return {count, total};
}

// ---------- RENDER MENU ----------
function foodCardHTML(item){
  const key = cartKey(item);
  const inCart = cart[key];
  let footerHTML;
  if(item.variants){
    footerHTML = `<div class="variant-row">` + item.variants.map(v=>{
      const vkey = cartKey(item, v);
      const line = cart[vkey];
      if(line){
        return `<div class="qty-control" data-key="${vkey}">
          <button class="qty-minus">−</button><span>${line.qty}</span><button class="qty-plus">+</button>
        </div>`;
      }
      return `<button class="variant-btn" data-add-variant="${v.label}">${v.label} ₹${v.price}</button>`;
    }).join('') + `</div>`;
    return `<div class="food-card" data-id="${item.id}">
      <div class="food-img-wrap" data-img="${item.img}" data-name="${item.name}">
        <img src="${item.img}" alt="${item.name}" loading="lazy" decoding="async" onerror="this.onerror=null;this.src='logo.png';this.classList.add('img-fallback');">
      </div>
      <div class="food-body">
        <h3 class="food-name">${item.name}</h3>
        <p class="food-desc">${item.desc}</p>
        ${footerHTML}
      </div>
    </div>`;
  }
  if(inCart){
    footerHTML = `<div class="qty-control" data-key="${key}">
      <button class="qty-minus">−</button><span>${inCart.qty}</span><button class="qty-plus">+</button>
    </div>`;
  } else {
    footerHTML = `<button class="add-btn" data-add="1">Add +</button>`;
  }
  return `<div class="food-card" data-id="${item.id}">
    <div class="food-img-wrap" data-img="${item.img}" data-name="${item.name}">
      <img src="${item.img}" alt="${item.name}" loading="lazy" decoding="async" onerror="this.onerror=null;this.src='logo.png';this.classList.add('img-fallback');">
    </div>
    <div class="food-body">
      <h3 class="food-name">${item.name}</h3>
      <p class="food-desc">${item.desc}</p>
      <div class="food-footer">
        <span class="food-price">₹${item.price}</span>
        ${footerHTML}
      </div>
    </div>
  </div>`;
}

function renderMenu(){
  const activeTab = document.querySelector('.tab.active').dataset.cat;
  const grid = document.getElementById('menuGrid');
  const items = MENU[activeTab];
  if(!items || items.length===0){
    grid.innerHTML = `<p class="others-empty">More items coming soon.</p>`;
    return;
  }
  grid.innerHTML = items.map(foodCardHTML).join('');

  grid.querySelectorAll('.add-btn').forEach(btn=>{
    btn.addEventListener('click', e=>{
      const id = e.target.closest('.food-card').dataset.id;
      addToCart(findMenuItemById(id));
    });
  });
  grid.querySelectorAll('[data-add-variant]').forEach(btn=>{
    btn.addEventListener('click', e=>{
      const id = e.target.closest('.food-card').dataset.id;
      const item = findMenuItemById(id);
      const variant = item.variants.find(v=>v.label===e.target.dataset.addVariant);
      addToCart(item, variant);
    });
  });
  grid.querySelectorAll('.qty-plus').forEach(btn=>{
    btn.addEventListener('click', e=>changeQty(e.target.closest('.qty-control').dataset.key, 1));
  });
  grid.querySelectorAll('.qty-minus').forEach(btn=>{
    btn.addEventListener('click', e=>changeQty(e.target.closest('.qty-control').dataset.key, -1));
  });
  grid.querySelectorAll('.food-img-wrap').forEach(wrap=>{
    wrap.addEventListener('click', ()=>{
      wrap.classList.add('tapped');
      setTimeout(()=>wrap.classList.remove('tapped'), 200);
      openLightbox(wrap.dataset.img, wrap.dataset.name);
    });
  });
}

// ---------- RENDER CART ----------
function renderCartDrawer(){
  const container = document.getElementById('cartItems');
  const entries = Object.entries(cart);
  if(entries.length===0){
    container.innerHTML = `<p class="empty-cart">Your cart is empty.</p>`;
  } else {
    container.innerHTML = entries.map(([key,line])=>`
      <div class="cart-line" data-key="${key}">
        <img src="${line.img}" alt="${line.name}" loading="lazy" onerror="this.onerror=null;this.src='logo.png';this.classList.add('img-fallback');">
        <div class="cart-line-info">
          <div class="name">${line.name}</div>
          <div class="price">₹${line.price} x ${line.qty}</div>
          <div class="qty-control" data-key="${key}">
            <button class="qty-minus">−</button><span>${line.qty}</span><button class="qty-plus">+</button>
          </div>
        </div>
        <button class="remove-x" data-remove="${key}">&times;</button>
      </div>
    `).join('');
    container.querySelectorAll('.qty-plus').forEach(b=>b.addEventListener('click', e=>changeQty(e.target.closest('.qty-control').dataset.key,1)));
    container.querySelectorAll('.qty-minus').forEach(b=>b.addEventListener('click', e=>changeQty(e.target.closest('.qty-control').dataset.key,-1)));
    container.querySelectorAll('[data-remove]').forEach(b=>b.addEventListener('click', e=>removeFromCart(e.target.dataset.remove)));
  }
  const {total} = cartTotals();
  document.getElementById('subtotal').textContent = `₹${total}`;
  document.getElementById('total').textContent = `₹${total}`;
}

function renderFloatingCart(){
  const {count,total} = cartTotals();
  const fab = document.getElementById('floatingCart');
  if(count===0){ fab.hidden = true; return; }
  fab.hidden = false;
  document.getElementById('cartCount').textContent = `${count} Item${count>1?'s':''}`;
  document.getElementById('cartTotalMini').textContent = `₹${total}`;
}

function renderAll(){
  renderMenu();
  renderCartDrawer();
  renderFloatingCart();
}

// ---------- LIGHTBOX ----------
function openLightbox(src, alt){
  document.getElementById('lightboxImg').src = src;
  document.getElementById('lightboxImg').alt = alt;
  document.getElementById('lightbox').classList.add('show');
}
function closeLightbox(){ document.getElementById('lightbox').classList.remove('show'); }

// ---------- CART DRAWER TOGGLE ----------
function openDrawer(){
  document.getElementById('cartDrawer').classList.add('open');
  document.getElementById('overlay').classList.add('show');
}
function closeDrawer(){
  document.getElementById('cartDrawer').classList.remove('open');
  document.getElementById('overlay').classList.remove('show');
}

// ---------- CHECKOUT MODAL ----------
function openCheckout(){
  document.getElementById('checkoutOverlay').classList.add('show');
  document.getElementById('stepDetails').classList.remove('hidden');
  document.getElementById('stepSummary').classList.add('hidden');
  document.getElementById('stepPayment').classList.add('hidden');
  closeDrawer();
}
function closeCheckout(){ document.getElementById('checkoutOverlay').classList.remove('show'); }

function goToSummary(){
  const name = document.getElementById('custName').value.trim();
  const mobile = document.getElementById('custMobile').value.trim();
  const errEl = document.getElementById('detailsError');
  if(!name || !mobile){ errEl.textContent = 'Please enter your name and mobile number.'; return; }
  if(!/^\d{10}$/.test(mobile)){ errEl.textContent = 'Please enter a valid 10-digit mobile number.'; return; }
  errEl.textContent = '';

  const table = document.getElementById('summaryTable');
  const {total} = cartTotals();
  table.innerHTML = Object.values(cart).map(l=>
    `<tr><td>${l.name} x ${l.qty}</td><td>₹${l.qty*l.price}</td></tr>`
  ).join('');
  document.getElementById('grandTotal').textContent = `₹${total}`;

  document.getElementById('stepDetails').classList.add('hidden');
  document.getElementById('stepSummary').classList.remove('hidden');
}

function goToPayment(){
  const {total} = cartTotals();
  document.getElementById('payAmount').textContent = total;
  const selected = document.querySelector('input[name=paymentMethod]:checked');
  if(!selected){ const first = document.querySelector('input[name=paymentMethod]'); if(first) first.checked = true; }
  document.getElementById('stepSummary').classList.add('hidden');
  document.getElementById('stepPayment').classList.remove('hidden');
}

function sendWhatsAppOrder(){
  const name = document.getElementById('custName').value.trim();
  const mobile = document.getElementById('custMobile').value.trim();
  const note = document.getElementById('custNote').value.trim();
  const {total} = cartTotals();
  const paymentMethod = document.querySelector('input[name=paymentMethod]:checked')?.value || 'PhonePe / Paytm';

  let lines = Object.values(cart).map(l => `${l.name} x ${l.qty} = ₹${l.qty*l.price}`);
  let msg = `Hello OYEE HOYEE CHAAT,\n\nI want to place an order.\n\nName: ${name}\nMobile: ${mobile}\n`;
  if(note) msg += `Note: ${note}\n`;
  msg += `\nOrder:\n\n${lines.join('\n')}\n\nTotal: ₹${total}\n\nPayment: UPI\nPayment Method: ${paymentMethod}\n\nPlease confirm my order.`;

  const url = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(msg)}`;
  window.open(url, '_blank');

  cart = {};
  saveCart();
  renderAll();
  closeCheckout();
}

// ---------- INIT ----------
document.addEventListener('DOMContentLoaded', ()=>{
  renderAll();

  document.querySelectorAll('.tab').forEach(tab=>{
    tab.addEventListener('click', ()=>{
      document.querySelector('.tab.active').classList.remove('active');
      tab.classList.add('active');
      renderMenu();
    });
  });

  document.getElementById('hamburger').addEventListener('click', ()=>{
    document.getElementById('navLinks').classList.toggle('open');
  });
  document.querySelectorAll('.nav-links a').forEach(a=>{
    a.addEventListener('click', ()=>document.getElementById('navLinks').classList.remove('open'));
  });

  document.getElementById('floatingCart').addEventListener('click', openDrawer);
  document.getElementById('closeCart').addEventListener('click', closeDrawer);
  document.getElementById('overlay').addEventListener('click', closeDrawer);

  document.getElementById('proceedBtn').addEventListener('click', ()=>{
    if(cartTotals().count===0) return;
    openCheckout();
  });
  document.getElementById('closeCheckout').addEventListener('click', closeCheckout);
  document.getElementById('checkoutOverlay').addEventListener('click', (e)=>{
    if(e.target.id==='checkoutOverlay') closeCheckout();
  });
  document.getElementById('toSummaryBtn').addEventListener('click', goToSummary);
  document.getElementById('toPaymentBtn').addEventListener('click', goToPayment);
  document.getElementById('confirmPaidBtn').addEventListener('click', sendWhatsAppOrder);

  document.getElementById('lightboxClose').addEventListener('click', closeLightbox);
  document.getElementById('lightbox').addEventListener('click', e=>{
    if(e.target.id==='lightbox') closeLightbox();
  });
});
