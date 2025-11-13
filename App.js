window.addEventListener("DOMContentLoaded", showCartSummary);
function showCartSummary() {
  let cart = JSON.parse(localStorage.getItem('cart') || "[]");
  let out = "";
  let total = 0;
  cart.forEach((item, idx) => {
    total += item.price * item.qty;
    out += `
      <div style="display:flex;align-items:center;margin-bottom:20px;">
        <img src="${item.image}" width="60" style="border-radius:5px;margin-right:12px;">
        <div>
          <b>${item.name}</b><br>
          ₹${item.price} x ${item.qty} = ₹${item.price * item.qty}
        </div>
        <button onclick="updateQty('${item.id}', -1)" class="qty-btn" style="margin-left:15px;">-</button>
        <span>${item.qty}</span>
        <button onclick="updateQty('${item.id}', 1)" class="qty-btn">+</button>
        <button onclick="removeFromCart('${item.id}')" style="margin-left:10px;">Remove</button>
      </div>
    `;
  });
  document.getElementById("cart-items").innerHTML = out || "<p>Your cart is empty.</p>";
  document.getElementById("total").innerText = "Total: ₹" + total;

  // Show count in navbar
  document.getElementById("cart-count").innerText = cart.length;
}
function updateQty(id, diff) {
  let cart = JSON.parse(localStorage.getItem('cart') || "[]");
  const idx = cart.findIndex(i => i.id === id);
  if (idx !== -1) {
    cart[idx].qty += diff;
    if (cart[idx].qty <= 0) cart.splice(idx, 1);
    localStorage.setItem('cart', JSON.stringify(cart));
    showCartSummary();
  }
}
function removeFromCart(id) {
  let cart = JSON.parse(localStorage.getItem('cart') || "[]");
  cart = cart.filter(i => i.id !== id);
  localStorage.setItem('cart', JSON.stringify(cart));
  showCartSummary();
}
function checkout() {
  alert("Order placed! (Simulation)");
  localStorage.removeItem('cart');
  showCartSummary();
}
