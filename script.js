// Products
const products = [
  { name: "APEX-R Carbon Helmet", price: "$1,249", tag: "FIM Homologated", img: "assets/helmet.jpg", spec: "1.4kg · Carbon Fiber · 6 Vents" },
  { name: "GP-Pro Race Gloves", price: "$349", tag: "Knuckle Carbon", img: "assets/gloves.jpg", spec: "Kangaroo Leather · Pre-curved" },
  { name: "Veloce 1-Piece Suit", price: "$2,490", tag: "CE-AAA Rated", img: "assets/jacket.jpg", spec: "Cowhide · Aerodynamic Hump" },
  { name: "Stratos GP Boots", price: "$579", tag: "Ankle Brace System", img: "assets/boots.jpg", spec: "Microfiber · Magnesium Slider" },
];

const grid = document.getElementById("productGrid");
products.forEach((p, i) => {
  const el = document.createElement("article");
  el.className = "product rise";
  el.style.animationDelay = `${i * 0.1}s`;
  el.innerHTML = `
    <div class="tag">${p.tag}</div>
    <div class="ph"><img src="${p.img}" alt="${p.name}" loading="lazy" /></div>
    <div class="body">
      <h3>${p.name}</h3>
      <p class="spec">${p.spec}</p>
      <div class="bottom">
        <span class="price">${p.price}</span>
        <button class="add">Add +</button>
      </div>
    </div>
    <div class="underline"></div>
  `;
  grid.appendChild(el);
});

// Ticker
const tickerItems = ["Free shipping over $250", "CE-AAA Rated", "Worn by champions", "30-day returns", "Crash replacement program", "Track tested daily", "Built for superbikes", "FIM homologated"];
const ticker = document.getElementById("ticker");
const buildTicker = () => tickerItems.map(t => `<span>${t}<span style="font-size:1.5rem;margin-left:3rem">◆</span></span>`).join("");
ticker.innerHTML = buildTicker() + buildTicker();

// Parallax hero
const heroImg = document.getElementById("heroImg");
const bikeImg = document.getElementById("bikeImg");
window.addEventListener("scroll", () => {
  const y = window.scrollY;
  if (heroImg) heroImg.style.transform = `translateY(${y * 0.3}px) scale(1.1)`;
  if (bikeImg) bikeImg.style.transform = `translateX(${-y * 0.05}px)`;
});

// Form
document.getElementById("contactForm").addEventListener("submit", (e) => {
  e.preventDefault();
  alert("Thanks! We'll be in touch within 24 hours.");
  e.target.reset();
});

// Reveal on scroll
const io = new IntersectionObserver((entries) => {
  entries.forEach(en => { if (en.isIntersecting) { en.target.classList.add("rise"); io.unobserve(en.target); } });
}, { threshold: 0.1 });
document.querySelectorAll(".feature, .quote, .contact-row").forEach(el => io.observe(el));
