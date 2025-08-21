// Product list (id, name, price)
const products = [
  { id: 1, name: "Classic T-Shirt", price: 499 },
  { id: 2, name: "Baggy Jeans", price: 999 },
  { id: 3, name: "Cool Hoodie", price: 1499 },
  { id: 4, name: "Sunglasses", price: 799 }
];

let cart = [];
let total = 0;

function addToCart(product, price) {
  cart.push({ product, price });
  total += price;
  updateCart();
}

function updateCart() {
  const cartItems = document.getElementById("cart-items");
  const totalEl = document.getElementById("total");
  cartItems.innerHTML = "";
  let total = 0;

  cart.forEach(item => {
    const li = document.createElement("li");
    li.textContent = item.product + " - ₹" + item.price;
    cartItems.appendChild(li);
    total += item.price;   // ✅ This line adds the price
  });

  totalEl.textContent = "Total:₹" + total;
}

function clearCart() {
  cart = [];
  total = 0;
  updateCart();
}
