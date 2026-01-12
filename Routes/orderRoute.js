const express = require("express");
const router = express.Router();
const orderCont = require("../controllers/orderController");

router.get("/", orderCont.findAllOrders);
router.get("/:id", orderCont.getOrderById);
router.post("/create", orderCont.createOrder);
router.put("/update/:id", orderCont.updateOrder);
router.put("/changestatus/:id", orderCont.changeStatus);
router.delete("/:id", orderCont.deleteOrder);

module.exports = router;
