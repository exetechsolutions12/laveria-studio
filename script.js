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
function getBirthdayCardImage(productId) { return productId === "birthday-cake-cocktail" ? "assets/images/birthday-cake-cocktail-envelope.jpg" : "assets/images/birthday-books-envelope.jpg"; }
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
      return '<article class="cart-line"><img class="cart-line-image" src="'+image+'" alt="'+name+'"><div class="cart-line-details"><h2>'+name+'</h2><p>Quantity: '+Number(item.quantity||1)+'</p>'+(item.personalisation?'<p>Receiver / front name: '+escapeCartText(item.personalisation)+'</p>':'<p>Receiver / front name: Not provided</p>')+(item.insideMessage?'<p>Inside message: '+escapeCartText(item.insideMessage).replace(/\n/g,"<br>")+'</p>':'<p>Inside message: None</p>')+'<button class="cart-remove" type="button" data-remove-item="'+index+'">Remove</button></div></article>';
    }).join("");
    cartContents.querySelectorAll("[data-remove-item]").forEach((button)=>button.addEventListener("click",()=>{
      const next=readCart();next.splice(Number(button.dataset.removeItem),1);saveCart(next);location.reload();
    }));
  }else{
    cartContents.innerHTML='<p>Your bag is empty.</p><a class="button button-dark" href="category.html?category=gc-birthday">Browse birthday cards</a>';
  }
}
