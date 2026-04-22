const express = require("express");
const cors = require("cors");
const mongoose = require("mongoose");

const app = express();

app.use(cors());
app.use(express.json());

// connect DB
mongoose.connect("mongodb://127.0.0.1:27017/honeyshop");

// routes
app.use("/products", require("./Product"));
app.use("/orders", require("./order"));
app.use("/users", require("./user"));

app.listen(3000, () => console.log("Server running"));