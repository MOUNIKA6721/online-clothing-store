const products = [
  { id: 1, name: "Silk Saree", price: 2800, category: "Sarees" },
  { id: 2, name: "Cotton Saree", price: 1500, category: "Sarees" },
  { id: 3, name: "Printed Saree", price: 1800, category: "Sarees" },
  { id: 4, name: "Denim Jeans", price: 1300, category: "Jeans" },
  { id: 5, name: "Ripped Jeans", price: 1450, category: "Jeans" },
  { id: 6, name: "High-Waist Jeans", price: 1250, category: "Jeans" },
  { id: 7, name: "Casual T-Shirt", price: 700, category: "T-Shirts" },
  { id: 8, name: "Graphic T-Shirt", price: 800, category: "T-Shirts" },
  { id: 9, name: "Men's Polo T-Shirt", price: 850, category: "T-Shirts" },
];

let cart = [];

const productContainer = document.getElementById("products");
const cartItemsContainer = document.getElementById("cart-items");
const cartCount = document.getElementById("cart-count");
const totalPrice = document.getElementById("total-price");

function renderProducts(list) {
  productContainer.innerHTML = "";
  list.forEach(product => {
    const card = document.createElement("div");
    card.classList.add("product-card");
    card.innerHTML = `
      <h3>${product.name}</h3>
      <p>Price: ₹${product.price}</p>
      <button onclick="addToCart(${product.id})">Add to Cart</button>
    `;
    productContainer.appendChild(card);
  });
}

function filterProducts(category) {
  if (category === "All") {
    renderProducts(products);
  } else {
    const filtered = products.filter(p => p.category === category);
    renderProducts(filtered);
  }
}

function addToCart(id) {
  const product = products.find(p => p.id === id);
  const item = cart.find(i => i.id === id);
  if (item) {
    item.qty++;
  } else {
    cart.push({ ...product, qty: 1 });
  }
  updateCart();
}

function updateCart() {
  cartItemsContainer.innerHTML = "";
  let total = 0;
  cart.forEach(item => {
    total += item.price * item.qty;
    const div = document.createElement("div");
    div.classList.add("cart-item");
    div.innerHTML = `${item.name} x ${item.qty} = ₹${item.price * item.qty}`;
    cartItemsContainer.appendChild(div);
  });
  cartCount.textContent = cart.reduce((acc, item) => acc + item.qty, 0);
  totalPrice.textContent = total;
}

// Initially show all products
renderProducts(products);
