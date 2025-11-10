const express = require("express");
const {
  getAllProducts,
  getProductById,
  createProduct,
  updateProduct,
  deleteProduct
} = require("../services/productServices");

const { isAdmin, isEditor } = require("../middlewares/roleMiddleware");

const router = express.Router();

router.get("/", getAllProducts);
router.get("/:id", getProductById);
router.post("/", createProduct);
router.put("/:id", isEditor, updateProduct);
router.delete("/:id", isAdmin, deleteProduct);

module.exports = router;
