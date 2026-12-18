const menuButton = document.querySelector(".menu-toggle");
const navigation = document.querySelector(".main-nav");

if (menuButton && navigation) {
  menuButton.addEventListener("click", () => {
    const isOpen = navigation.classList.toggle("open");
    menuButton.setAttribute("aria-expanded", String(isOpen));
    menuButton.setAttribute("aria-label", isOpen ? "Close navigation" : "Open navigation");
    menuButton.textContent = isOpen ? "×" : "☰";
  });

  navigation.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => {
      navigation.classList.remove("open");
      menuButton.setAttribute("aria-expanded", "false");
      menuButton.setAttribute("aria-label", "Open navigation");
      menuButton.textContent = "☰";
    });
  });
}

const year = document.querySelector("#year");
if (year) year.textContent = new Date().getFullYear();

const newsletterForm = document.querySelector(".newsletter-form");
if (newsletterForm) {
  newsletterForm.addEventListener("submit", (event) => {
    event.preventDefault();
    const message = newsletterForm.querySelector(".form-message");
    if (message) message.textContent = "Thanks for your interest! Newsletter sign-up will be available when the shop launches.";
    newsletterForm.reset();
  });
}
const contactForm = document.querySelector(".contact-form");
if (contactForm) {
  contactForm.addEventListener("submit", (event) => {
    event.preventDefault();
    const message = contactForm.querySelector(".form-message");
    if (message) message.textContent = "Thank you for your message. The contact form will be connected before launch.";
  });
}


const shopDropdowns = document.querySelectorAll(".nav-dropdown");
shopDropdowns.forEach((dropdown) => {
  const toggle = dropdown.querySelector(".nav-dropdown-toggle");
  if (!toggle) return;
  toggle.addEventListener("click", (event) => {
    event.stopPropagation();
    const willOpen = !dropdown.classList.contains("open");
    shopDropdowns.forEach((item) => {
      item.classList.remove("open");
      item.querySelector(".nav-dropdown-toggle")?.setAttribute("aria-expanded", "false");
    });
    dropdown.classList.toggle("open", willOpen);
    toggle.setAttribute("aria-expanded", String(willOpen));
  });
});
document.addEventListener("click", (event) => {
  if (![...shopDropdowns].some((dropdown) => dropdown.contains(event.target))) {
    shopDropdowns.forEach((dropdown) => {
      dropdown.classList.remove("open");
      dropdown.querySelector(".nav-dropdown-toggle")?.setAttribute("aria-expanded", "false");
    });
  }
});
document.addEventListener("keydown", (event) => {
  if (event.key === "Escape") {
    shopDropdowns.forEach((dropdown) => {
      dropdown.classList.remove("open");
      dropdown.querySelector(".nav-dropdown-toggle")?.setAttribute("aria-expanded", "false");
    });
  }
});


/* Simple local shopping bag for the website preview */
const CART_STORAGE_KEY = "laveria-cart";
function readCart() {
  try { return JSON.parse(localStorage.getItem(CART_STORAGE_KEY) || "[]"); }
  catch { return []; }
}
function saveCart(cart) {
  localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(cart));
  const count = cart.reduce((sum, item) => sum + Number(item.quantity || 0), 0);
  document.querySelectorAll(".bag-link span").forEach((el) => { el.textContent = String(count); });
}
document.querySelectorAll(".bag-link").forEach((link) => { link.href = "cart.html"; });
function getBirthdayCardImage(productId) { const images={ "birthday-cake-cocktail":"assets/images/birthday-cake-cocktail-envelope.jpg","birthday-floral-jug":"assets/images/birthday-floral-jug-envelope.svg","birthday-strawberry-cocktail":"assets/images/birthday-strawberry-cocktail-envelope.svg","birthday-pink-bouquet":"assets/images/birthday-pink-bouquet-envelope.svg","birthday-berry-cake":"assets/images/birthday-berry-cake-envelope.svg" }; return images[productId] || "assets/images/birthday-books-envelope.jpg"; }
function ensureCartDrawer() {
  let overlay=document.querySelector("#cart-drawer-overlay");
  if(overlay) return overlay;
  overlay=document.createElement("div");
  overlay.id="cart-drawer-overlay";
  overlay.className="cart-drawer-overlay";
  overlay.hidden=true;
  overlay.innerHTML='<aside class="cart-drawer" role="dialog" aria-modal="true" aria-labelledby="cart-drawer-title" tabindex="-1"><header class="cart-drawer-header"><h2 id="cart-drawer-title">Your bag</h2><button type="button" class="cart-drawer-close" aria-label="Close bag">×</button></header><div class="cart-drawer-body"><p class="cart-drawer-added">Added to your bag</p><div class="cart-drawer-items"></div></div><footer class="cart-drawer-footer"><a class="button button-dark cart-drawer-view" href="cart.html">View bag</a><button class="cart-drawer-continue" type="button">Continue shopping</button></footer></aside>';
  document.body.append(overlay);
  const close=()=>{overlay.hidden=true;document.body.classList.remove("cart-drawer-open");};
  overlay.querySelector(".cart-drawer-close").addEventListener("click",close);
  overlay.querySelector(".cart-drawer-continue").addEventListener("click",close);
  overlay.querySelector(".cart-drawer-view").addEventListener("click",close);
  overlay.addEventListener("click",event=>{if(event.target===overlay)close();});
  document.addEventListener("keydown",event=>{if(event.key==="Escape"&&!overlay.hidden)close();});
  return overlay;
}
function showCartDrawer(productId, personalisation="", insideMessage="") {
  const cart=readCart();
  const added=cart.find(item=>item.id===productId&&item.personalisation===personalisation&&(item.insideMessage||"")===insideMessage);
  if(!added)return;
  const overlay=ensureCartDrawer();
  overlay.querySelector(".cart-drawer-added").textContent=added.name+" added to your bag";
  overlay.querySelector(".cart-drawer-items").innerHTML=cart.map(item=>{
    const title=escapeCartText(item.name);
    const image=escapeCartText(item.image||getBirthdayCardImage(item.id));
    return '<article class="cart-drawer-item"><img src="'+image+'" alt="'+title+'"><div><h3>'+title+'</h3><p>Quantity: '+Number(item.quantity||1)+'</p><p>Receiver / front name: '+(item.personalisation?escapeCartText(item.personalisation):"Not provided")+'</p><p>Inside message: '+(item.insideMessage?escapeCartText(item.insideMessage).replace(/\n/g,"<br>"):"None")+'</p></div></article>';
  }).join("");
  overlay.hidden=false;
  document.body.classList.add("cart-drawer-open");
  overlay.querySelector(".cart-drawer-close").focus();
}
function addBirthdayCard(quantity, personalisation, productId="birthday-books-card", productName="Personalised Birthday Card", insideMessage="") {
  const cart = readCart();
  const existing = cart.find((item) => item.id === productId && item.personalisation === personalisation && (item.insideMessage || "") === insideMessage);
  if (existing) { existing.quantity += quantity; existing.image = getBirthdayCardImage(productId); }
  else cart.push({id:productId,name:productName,image:getBirthdayCardImage(productId),quantity,personalisation,insideMessage});
  saveCart(cart);
}
document.querySelectorAll("[data-add-product], [data-add-birthday-card]").forEach((button) => {
  button.addEventListener("click", () => {
    addBirthdayCard(1, "", button.dataset.productId || "birthday-books-card", button.dataset.productName || "Personalised Birthday Card", "");
    const feedback=button.parentElement.querySelector(".cart-feedback");
    if(feedback) feedback.textContent="Added to your bag.";
    showCartDrawer(button.dataset.productId || "birthday-books-card", "", "");
  });
});
document.querySelectorAll(".product-cart-form").forEach((cartForm)=>{
  const quantityInput=cartForm.querySelector('[name="quantity"]');
  cartForm.querySelectorAll("[data-quantity-change]").forEach((button)=>{
    button.addEventListener("click",()=>{
      const next=Math.min(99,Math.max(1,Number(quantityInput.value||1)+Number(button.dataset.quantityChange)));
      quantityInput.value=String(next);
    });
  });
  cartForm.addEventListener("submit",(event)=>{
    event.preventDefault();
    const quantity=Math.min(99,Math.max(1,Number(quantityInput.value||1)));
    const name=cartForm.querySelector('[name="personalisation"]').value.trim();
    const insideMessage=cartForm.querySelector('[name="insideMessage"]').value;
    if(!name){cartForm.querySelector('[name="personalisation"]').focus();return;}
    addBirthdayCard(quantity,name,cartForm.dataset.productId||"birthday-books-card",cartForm.dataset.productName||"Personalised Birthday Card",insideMessage);
    showCartDrawer(cartForm.dataset.productId||"birthday-books-card",name,insideMessage);
    cartForm.querySelector(".cart-feedback").textContent=quantity===1?"Added to your bag.":quantity+" added to your bag.";
  });
});
saveCart(readCart());
function escapeCartText(value) {
  return String(value || "").replace(/[&<>"]/g,char=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[char]));
}
const cartContents=document.querySelector("#cart-contents");
if(cartContents){
  const cart=readCart();
  if(cart.length){
    cartContents.innerHTML=cart.map((item,index)=>{
      const image=escapeCartText(item.image||getBirthdayCardImage(item.id));
      const name=escapeCartText(item.name);
      return '<article class="cart-line" style="display:grid;grid-template-columns:minmax(96px,140px) minmax(0,1fr);gap:24px;align-items:start;padding:24px 0;border-bottom:1px solid #e5d9d5"><img class="cart-line-image" style="display:block;width:100%;max-width:140px;height:auto;aspect-ratio:1;object-fit:cover;border-radius:8px" src="'+image+'" alt="'+name+'"><div class="cart-line-details"><h2>'+name+'</h2><p>Quantity: '+Number(item.quantity||1)+'</p>'+(item.personalisation?'<p>Receiver / front name: '+escapeCartText(item.personalisation)+'</p>':'<p>Receiver / front name: Not provided</p>')+(item.insideMessage?'<p>Inside message: '+escapeCartText(item.insideMessage).replace(/\n/g,"<br>")+'</p>':'<p>Inside message: None</p>')+'<button class="cart-remove" type="button" data-remove-item="'+index+'">Remove</button></div></article>';
    }).join("");
    cartContents.querySelectorAll("[data-remove-item]").forEach((button)=>button.addEventListener("click",()=>{
      const next=readCart();next.splice(Number(button.dataset.removeItem),1);saveCart(next);location.reload();
    }));
  }else{
    cartContents.innerHTML='<p>Your bag is empty.</p><a class="button button-dark" href="category.html?category=gc-birthday">Browse birthday cards</a>';
  }
}
