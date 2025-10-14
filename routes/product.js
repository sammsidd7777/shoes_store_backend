const express = require("express");
const {  allProducts, productDetail, deleteProduct, addProduct, dashboardData, getHomepageData, productGenCat } = require("../controllers/productCantroller");
const { uploadImages } = require("../controllers/globleCantroller");

const router = express.Router();

// image upload
router.post("/upload", uploadImages);
router.get("/",dashboardData)

// product routes
router.get("/:gender/:category",productGenCat);

router.get("/homepage",getHomepageData);
router.get("/all", allProducts);
router.get("/:id", productDetail);



router.post("/add", addProduct);
router.delete("/delete/:id", deleteProduct);

module.exports = router;
