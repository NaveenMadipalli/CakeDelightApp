// ✅ Use ONE hostname everywhere
const API = "http://127.0.0.1:3000";

/* =========================================================
   LOAD CAKES (WITH OPTIONAL FILTER QUERY)
========================================================= */
async function loadCakes(query = "") {
  const cakesDiv = document.getElementById("cakes");
  if (!cakesDiv) return;

  console.log("📡 Loading cakes with query:", query);

  const res = await fetch(`${API}/cakes${query}`);
  const cakes = await res.json();

  cakesDiv.innerHTML = "";

  if (cakes.length === 0) {
    cakesDiv.innerHTML = "<p>No cakes found for this price range.</p>";
    return;
  }

  cakes.forEach(cake => {
    cakesDiv.innerHTML += `
      <div class="card">
        <img src="${cake.image}" alt="${cake.name}"
             onerror="this.src='https://via.placeholder.com/300x200?text=Cake'">
        <h3>${cake.name}</h3>
        <p>₹${cake.price}</p>
        <button onclick='addToCart(${JSON.stringify(cake)})'>
          Add to Cart
        </button>
      </div>
    `;
  });
}

/* =========================================================
   PRICE FILTER HANDLER
========================================================= */
function applyPriceFilter() {
  const filter = document.getElementById("priceFilter").value;
  let query = "";

  if (filter === "") {
    loadCakes();
    return;
  }

  if (filter === "300-400") {
    query = "?minPrice=300&maxPrice=400";
  } else if (filter === "400-500") {
    query = "?minPrice=400&maxPrice=500";
  } else if (filter === "500-600") {
    query = "?minPrice=500&maxPrice=600";
  } else if (filter === "600+") {
    query = "?minPrice=600";
  }

  loadCakes(query);
}

async function loadCakes(query = "") {
  const cakesDiv = document.getElementById("cakes");
  if (!cakesDiv) return;

  console.log("📡 API CALL:", `${API}/cakes${query}`);

  const res = await fetch(`${API}/cakes${query}`);
  const cakes = await res.json();

  cakesDiv.innerHTML = "";

  if (cakes.length === 0) {
    cakesDiv.innerHTML = "<p>No cakes found</p>";
    return;
  }

  cakes.forEach(cake => {
    cakesDiv.innerHTML += `
      <div class="card">
        <img src="${cake.image}" alt="${cake.name}">
        <h3>${cake.name}</h3>
        <p>₹${cake.price}</p>
        <button onclick='addToCart(${JSON.stringify(cake)})'>Add to Cart</button>
      </div>
    `;
  });
}



/* =========================================================
   ADD TO CART
========================================================= */
async function addToCart(cake) {
  await fetch(`${API}/cart`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(cake)
  });
  alert("Added to cart");
}

/* =========================================================
   LOAD CART PAGE
========================================================= */
async function loadCart() {
  const cartDiv = document.getElementById("cart");
  if (!cartDiv) return;

  const res = await fetch(`${API}/cart`);
  const cart = await res.json();

  cartDiv.innerHTML = "";

  if (cart.length === 0) {
    cartDiv.innerHTML = "<p>Cart is empty</p>";
    return;
  }

  cart.forEach(item => {
    cartDiv.innerHTML += `
      <div class="card">
        <h3>${item.name}</h3>
        <p>₹${item.price}</p>
        <button onclick="removeFromCart(${item.cakeid})">
          Remove
        </button>
      </div>
    `;
  });
}

/* =========================================================
   REMOVE FROM CART
========================================================= */
async function removeFromCart(cakeid) {
  await fetch(`${API}/cart/${cakeid}`, { method: "DELETE" });
  loadCart();
}

/* =========================================================
   CHECKOUT
========================================================= */
async function checkout() {
  const res = await fetch(`${API}/checkout`, { method: "POST" });
  const data = await res.json();

  console.log("✅ Checkout response:", data);

  localStorage.setItem("checkoutItems", JSON.stringify(data.items));

  alert("Checkout successful! Please rate your cakes.");
  window.location.href = "rate.html";
}

/* =========================================================
   LOAD RATING PAGE
========================================================= */
function loadRatings() {
  const ratingsDiv = document.getElementById("ratings");
  if (!ratingsDiv) return;

  const items = JSON.parse(localStorage.getItem("checkoutItems"));

  if (!items || items.length === 0) {
    ratingsDiv.innerHTML = "<p>⚠ No purchased cakes found to rate.</p>";
    return;
  }

  ratingsDiv.innerHTML = "";

  items.forEach(item => {
    ratingsDiv.innerHTML += `
      <div class="card">
        <h3>${item.name}</h3>
        <p>₹${item.price}</p>

        <select id="rating-${item.cakeid}">
          <option value="">Select rating</option>
          <option value="1">1 ⭐</option>
          <option value="2">2 ⭐⭐</option>
          <option value="3">3 ⭐⭐⭐</option>
          <option value="4">4 ⭐⭐⭐⭐</option>
          <option value="5">5 ⭐⭐⭐⭐⭐</option>
        </select>

        <button id="btn-${item.cakeid}"
                onclick="submitRating(${item.cakeid})">
          Submit Rating
        </button>
      </div>
    `;
  });
}

/* =========================================================
   SUBMIT RATING
========================================================= */
async function submitRating(cakeid) {
  const ratingSelect = document.getElementById(`rating-${cakeid}`);
  const rating = ratingSelect.value;

  if (!rating) {
    alert("Please select a rating");
    return;
  }

  await fetch(`${API}/rate`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ cakeid, rating })
  });

  alert("Rating submitted!");

  ratingSelect.disabled = true;
  document.getElementById(`btn-${cakeid}`).disabled = true;

  const items = JSON.parse(localStorage.getItem("checkoutItems")) || [];
  const allRated = items.every(
    item => document.getElementById(`rating-${item.cakeid}`).disabled
  );

  if (allRated) {
    localStorage.removeItem("checkoutItems");
  }
}

/* =========================================================
   AUTO LOAD (SAFE FOR ALL PAGES)
========================================================= */
document.addEventListener("DOMContentLoaded", () => {
  loadCakes();   // index.html
  loadCart();    // cart.html
  loadRatings(); // rate.html
});
