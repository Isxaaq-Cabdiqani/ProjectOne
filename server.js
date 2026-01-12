require("dotenv").config();
const express = require("express");
const mongoose = require("mongoose");

const _port = process.env.PORT;
const app = express();
app.use(express.json());

app.use("/product", require("./routes/productRoute"));
app.use("/order", require("./routes/orderRoute"));

mongoose
  .connect(process.env.MONGO_URI)
  .then(() => console.log("Connected to DB"))
  .catch((err) => console.error(err));

app.listen(_port, () => console.log("Server running on port 3000"));
