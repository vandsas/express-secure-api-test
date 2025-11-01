const express = require("express");
const router = express.Router();
const productController = require("../controllers/product.controller");
const { authToken, authAdmin } = require("../middleware/auth");

router.get("/", authToken, productController.getAllProducts);
router.post("/", [authToken, authAdmin], productController.createProducts);
router.put("/:id", [authToken, authAdmin], productController.updateProducts);
router.delete("/:id", [authToken, authAdmin], productController.deleteProducts);

module.exports = router;
