const express = require("express");
const cors = require("cors");

const app = express();
const PORT = 3000;

app.use(cors());
app.use(express.json());


// 🛒 CART DATA (temporary memory)
let cart = [];


// ➕ ADD TO CART
app.post("/add-to-cart", (req, res) => {
  const { name, price } = req.body;

  cart.push({ name, price });

  res.json({
    message: "Added to cart",
    cart: cart
  });
});


// 🛒 GET CART
app.get("/cart", (req, res) => {
  let total = 0;

  cart.forEach(item => {
    total += Number(item.price);
  });

  res.json({
    cart: cart,
    total: total
  });
});


// ❌ REMOVE ITEM
app.post("/remove", (req, res) => {
  const { index } = req.body;

  cart.splice(index, 1);

  res.json({
    message: "Removed",
    cart: cart
  });
});


// 🚀 START SERVER
app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});