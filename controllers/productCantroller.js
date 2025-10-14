const Product = require("../models/ProductModels");

// ✅ Add Product
const addProduct = async (req, res) => {
  try {
    const {
      productName,
      productDescription,
      productCategory,
      gender,
      productPrice,
      discountPrice,
      sizes,
      colors,
      isFeatured,
      isNewArrival,
      isBestSeller,
      isOnDiscount,
      rating,
      reviewsCount,
      brand,
    } = req.body;

    // ✅ Handle images (from multer or direct JSON)
    const productImg = req.files?.length
      ? req.files.map((file) => file.filename)
      : Array.isArray(req.body.productImg)
        ? req.body.productImg
        : req.body.productImg
          ? [req.body.productImg]
          : [];

    // ✅ Validate required fields
    if (!productName || !productCategory || !productPrice || !productDescription) {
      return res.status(400).json({
        status: "error",
        message: "Missing required product fields",
      });
    }

    // ✅ Parse sizes & colors (handle if frontend sends as stringified JSON)
    let parsedSizes = [];
    let parsedColors = [];

    try {
      parsedSizes = typeof sizes === "string" ? JSON.parse(sizes) : sizes || [];
      parsedColors = typeof colors === "string" ? JSON.parse(colors) : colors || [];
    } catch (err) {
      return res.status(400).json({
        status: "error",
        message: "Invalid JSON format for sizes or colors",
      });
    }

    // ✅ Create product
    const newProduct = await Product.create({
      productName,
      productDescription,
      productCategory,
      gender,
      productPrice,
      discountPrice,
      productImg,
      sizes: parsedSizes,
      colors: parsedColors,
      isFeatured: Boolean(isFeatured),
      isNewArrival: Boolean(isNewArrival),
      isBestSeller: Boolean(isBestSeller),
      isOnDiscount: Boolean(isOnDiscount),
      rating: rating || 0,
      reviewsCount: reviewsCount || 0,
      brand: brand || "Adidas",
    });

    res.status(201).json({
      status: "success",
      product: newProduct,
    });

    console.log("✅ New product added:", newProduct);
  } catch (error) {
    console.error("❌ Error creating product:", error.message);
    res.status(500).json({
      status: "error",
      message: ["Something went wrong while adding the product", error.message],
    });
  }
};



// ✅ Get all products
const allProducts = async (req, res) => {
  try {
    const products = await Product.find()

    console.log(products,"produt")

    res.status(200).json({
      status: "OK",
      message: products ,
    });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};






const getHomepageData = async (req, res) => {
        try {
    const menProducts = await Product.find({ gender: "Men" });
    const womenProducts = await Product.find({ gender: "Women" });
    const kidsProducts = await Product.find({ gender: "Kids" });

    const category = await Product.find({}, { productCategory: 1,});

const uniqCategory = [...new Set(category.map(item => item.productCategory))];


    res.json({
      Men: menProducts,
      Women: womenProducts,
      Kids: kidsProducts,
      uniqCategory
    });
  } catch (error) {
    res.status(500).json({ error: "Server error" });
  }
};


// ✅ Get product detail by ID
const productDetail = async (req, res) => {
  try {
    const product_detail = await Product.findById(req.params.id);

    if (!product_detail) {
      return res.status(404).json({ status: "error", message: "Product not found" });
    }

    const category = product_detail.productCategory;
    const relatedProducts = await Product.find({ productCategory: category });

    const datas = { product_detail, relatedProducts };

    res.status(200).json({ status: "OK", message: { datas } });
  } catch (error) {
    res.status(400).json({ status: "error", message: error.message });
  }
};


const productGenCat = async (req, res) => {
    const { gender, category } = req.params;  

    try {
        // Example: fetch products based on gender and category from your database
        const products = await Product.find({ gender: gender, productCategory: category });

        if (!products.length) {
            return res.status(404).json({ message: "No products found" });
        }

        return res.status(200).json({ products });
    } catch (error) {
        console.error("Error fetching products:", error);
        return res.status(500).json({ message: "Server error" });
    }
};


// ✅ Delete product
const deleteProduct = async (req, res) => {
  try {
    const productId = req.params.id;
    await Product.findByIdAndDelete(productId);

    res.status(200).json({ status: "success", message: "Product removed" });
  } catch (error) {
    res.status(400).json({ status: "error", message: error.message });
  }
};


const dashboardData = async (req, res) => {
  try {
    // Categories count + products
    const categories = await Product.aggregate([
      { $unwind: "$productCategory" },
      {
        $group: {
          _id: "$productCategory",
          count: { $sum: 1 },
          products: { $push: "$$ROOT" } // collect all products in this category
        }
      },
      { $sort: { count: -1 } }
    ]);

    // Gender count + products
    const genders = await Product.aggregate([
      { $unwind: "$gender" },
      {
        $group: {
          _id: "$gender",
          count: { $sum: 1 },
          products: { $push: "$$ROOT" }
        }
      },
      { $sort: { count: -1 } }
    ]);

    // Sport count + products
    const sports = await Product.aggregate([
      { $unwind: "$sport" },
      {
        $group: {
          _id: "$sport",
          count: { $sum: 1 },
          products: { $push: "$$ROOT" }
        }
      },
      { $sort: { count: -1 } }
    ]);

    res.status(200).json({
      status: "OK",
      categories,
      genders,
      sports
    });
  } catch (error) {
    res.status(500).json({ status: "error", message: error.message });
  }
};






module.exports = {
  addProduct,
  allProducts,
  productDetail,
  deleteProduct,
  dashboardData,
  getHomepageData,
  productGenCat
};
