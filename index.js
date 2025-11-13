<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <title>Your Cart - Instant Food Mart</title>
  <link rel="stylesheet" href="style.css">
</head>
<body>
  <nav class="navbar">
    <div class="brand">Instant Food Mart</div>
    <div class="cart-link">
      <a href="cart.html">🛒 Cart (<span id="cart-count">0</span>)</a>
    </div>
  </nav>
  <main>
    <h1>Your Shopping Cart</h1>
    <div id="cart-items"></div>
    <h2 id="total"></h2>
    <button onclick="checkout()" class="checkout-btn">Order Now</button>
  </main>
  <footer>
    <div>
      <strong>Instant Food Mart</strong><br>
      Jankipuram Extension, Lucknow, Uttar Pradesh<br>
      Mobile: 9821933154, Email: contact@instantfood.com
    </div>
    <div>
      &copy; 2025 Instant Food Mart. All Rights Reserved.
    </div>
  </footer>
  <script src="cart.js"></script>
</body>
</html>
