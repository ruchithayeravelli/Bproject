const express = require("express");
const cors = require("cors");
const fs = require("fs");

const app = express();
app.use(cors());
app.use(express.json());

/* 👇 PASTE HERE */
app.get("/", (req, res) => {
  res.send("Backend is running");
});

/* Order API */
app.post("/order", (req, res) => {
  const orderData = req.body;

  let orders = [];

  if (fs.existsSync("orders.json")) {
    orders = JSON.parse(fs.readFileSync("orders.json"));
  }

  orders.push({
    id: Date.now(),
    product: orderData.product,
    quantity: orderData.quantity,
    price: orderData.price,
    date: new Date().toLocaleString(),
    status: "New"
  });

  fs.writeFileSync("orders.json", JSON.stringify(orders, null, 2));

  res.json({ message: "Order saved successfully" });
});

/* 👇 ALWAYS LAST */
app.listen(5000, () => {
  console.log("Backend running at http://localhost:5000");
});
