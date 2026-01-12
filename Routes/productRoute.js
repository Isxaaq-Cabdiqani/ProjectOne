const express = require("express");
const router = express.Router();
const productCont = require("../Controllers/productContreller");

router.get("/", productCont.findAllProduct);
router.get("/:id", productCont.getProductById);
router.post("/create", productCont.createProduct);
router.put("/update/:id", productCont.updateProduct);
router.delete("/:id", productCont.deleteProduct);

module.exports = router;
