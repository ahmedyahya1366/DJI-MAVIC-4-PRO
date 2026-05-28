// ===============================
// NAVBAR ACTIVE LINKS
// ===============================

const sections = document.querySelectorAll("section");
const navLinks = document.querySelectorAll(".nav-links a");

window.addEventListener("scroll", () => {

  let current = "";

  sections.forEach(section => {

    const sectionTop = section.offsetTop - 150;
    const sectionHeight = section.clientHeight;

    if (scrollY >= sectionTop) {
      current = section.getAttribute("id");
    }

  });

  navLinks.forEach(link => {

    link.classList.remove("active");

    if (link.getAttribute("href").includes(current)) {
      link.classList.add("active");
    }

  });

});


// ===============================
// ADD TO CART BUTTON
// ===============================

const cartBtn = document.querySelector(".btn-primary");

cartBtn.addEventListener("click", () => {

  showToast("✅ Product Added To Cart");

});


// ===============================
// WISHLIST BUTTON
// ===============================

const wishlistBtn = document.querySelector(".btn-secondary");

wishlistBtn.addEventListener("click", () => {

  wishlistBtn.classList.toggle("wishlist-active");

  if (wishlistBtn.classList.contains("wishlist-active")) {

    wishlistBtn.innerHTML = "❤️ Added To Wishlist";
    showToast("❤️ Added To Wishlist");

  } else {

    wishlistBtn.innerHTML = "🖤 Add To Wishlist";
    showToast("❌ Removed From Wishlist");

  }

});


// ===============================
// TOAST NOTIFICATION
// ===============================

function showToast(message) {

  const toast = document.createElement("div");

  toast.classList.add("toast");

  toast.innerText = message;

  document.body.appendChild(toast);

  setTimeout(() => {
    toast.classList.add("show");
  }, 100);

  setTimeout(() => {

    toast.classList.remove("show");

    setTimeout(() => {
      toast.remove();
    }, 300);

  }, 2500);

}


// ===============================
// BACK TO TOP BUTTON
// ===============================

const topBtn = document.createElement("button");

topBtn.innerHTML = "⬆";

topBtn.classList.add("top-btn");

document.body.appendChild(topBtn);

window.addEventListener("scroll", () => {

  if (window.scrollY > 500) {
    topBtn.classList.add("show");
  } else {
    topBtn.classList.remove("show");
  }

});

topBtn.addEventListener("click", () => {

  window.scrollTo({
    top: 0,
    behavior: "smooth"
  });

});


// ===============================
// DARK MODE
// ===============================

const darkBtn = document.createElement("button");

darkBtn.innerHTML = "🌙";

darkBtn.classList.add("dark-btn");

document.body.appendChild(darkBtn);

darkBtn.addEventListener("click", () => {

  document.body.classList.toggle("dark-mode");

  if (document.body.classList.contains("dark-mode")) {

    darkBtn.innerHTML = "☀";

  } else {

    darkBtn.innerHTML = "🌙";

  }

});


// ===============================
// SCROLL ANIMATION
// ===============================

const hiddenElements = document.querySelectorAll(
  ".review-card, .product-card, .winner, .hero-content, .hero-image"
);

const observer = new IntersectionObserver((entries) => {

  entries.forEach(entry => {

    if (entry.isIntersecting) {
      entry.target.classList.add("show-element");
    }

  });

});

hiddenElements.forEach(el => {

  el.classList.add("hidden-element");

  observer.observe(el);

});


// ===============================
// PRODUCT BUTTONS
// ===============================

const productButtons = document.querySelectorAll(".product-card button");

productButtons.forEach(button => {

  button.addEventListener("click", () => {

    showToast("🛒 Accessory Added Successfully");

  });

});


// ===============================
// SIMPLE IMAGE HOVER ZOOM
// ===============================

const images = document.querySelectorAll("img");

images.forEach(img => {

  img.addEventListener("mouseenter", () => {

    img.style.transform = "scale(1.05)";
    img.style.transition = "0.4s";

  });

  img.addEventListener("mouseleave", () => {

    img.style.transform = "scale(1)";

  });

});