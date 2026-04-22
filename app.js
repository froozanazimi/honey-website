// 🛒 CART LOAD FROM STORAGE
let cart = JSON.parse(localStorage.getItem("cart")) || [];


// ➕ ADD TO CART
function add(name, price) {

  console.log("ADD CLICKED:", name, price); // برای تست

  cart = JSON.parse(localStorage.getItem("cart")) || [];

  cart.push({
    name: name,
    price: Number(price)
  });

  localStorage.setItem("cart", JSON.stringify(cart));

  alert(name + " added to cart");
}


// 🛒 SHOW CART
function showCart() {

  let box = document.getElementById("cartItems");
  let totalBox = document.getElementById("total");

  if (!box || !totalBox) return;

  cart = JSON.parse(localStorage.getItem("cart")) || [];

  box.innerHTML = "";

  let total = 0;

  cart.forEach((item, index) => {

    total += Number(item.price);

    box.innerHTML += `
      <div class="cart-item">
        <span>${item.name} - ${item.price} AFN</span>
        <button onclick="removeItem(${index})">X</button>
      </div>
    `;
  });

  totalBox.innerText = total;
}


// ❌ REMOVE ITEM FROM CART
function removeItem(index) {

  cart = JSON.parse(localStorage.getItem("cart")) || [];

  cart.splice(index, 1);

  localStorage.setItem("cart", JSON.stringify(cart));

  showCart();
}


// 🔄 AUTO LOAD CART PAGE
if (window.location.pathname.includes("cart")) {
  showCart();
}

// LOGIN FUNCTION
function login() {

  let user = document.getElementById("username").value;
  let pass = document.getElementById("password").value;
  let msg = document.getElementById("msg");

  if (user === "admin" && pass === "1234") {

    msg.style.color = "green";
    msg.innerText = "Login successful ✔";

    setTimeout(() => {
      window.location.href = "index.html";
    }, 1000);

  } else {

    msg.style.color = "red";
    msg.innerText = "Wrong username or password ❌";
  }
}