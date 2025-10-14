const mongoose = require("mongoose");

const productSchema = new mongoose.Schema(
  {
    productName: {
      type: String,
      required: true,
      trim: true,
    },
    productDescription: {
      type: String,
      required: true,
    },
    productCategory: {
      type: String,
      enum: [
        "Running Shoes",
        "Sports Shoes",
        "Casual Shoes",
        "Formal Shoes",
        "Boots",
        "Sandals",
        "Slippers",
        "Sneakers",
        "Loafers",
        "Dress Shoes",
        "Hiking Shoes",
        "Waterproof Shoes",
        "Kids Shoes",
        "Comfort Shoes",
        "Luxury Shoes",
        "Outdoor Shoes"
      ],
      required: true,
    },
    gender: {
      type: String,
      enum: ["Men", "Women", "Kids", "Unisex"],
      default: "Unisex",
    },
    productPrice: {
      type: Number,
      required: true,
    },
    discountPrice: {
      type: Number,
    },
    productImg: [
      {
        type: String, // URL or filename
      },
    ],
    sizes: [
      {
        size: String, // "7 UK", "8 UK", etc.
        stock: { type: Number, default: 0 },
      },
    ],
    colors: [
      {
        name: String, // "Black", "White", etc.
        hexCode: String, // "#000000"
        images: [String], // Optional images per color
      },
    ],
    isFeatured: {
      type: Boolean,
      default: false,
    },
    isNewArrival: {
      type: Boolean,
      default: false,
    },
    isBestSeller: {
      type: Boolean,
      default: false,
    },
    isOnDiscount: {
      type: Boolean,
      default: false,
    },
    rating: {
      type: Number,
      min: 0,
      max: 5,
      default: 0,
    },
    reviewsCount: {
      type: Number,
      default: 0,
    },
    brand: {
      type: String,
      default: "Adidas",
    },
  },
  { timestamps: true }
);

module.exports = mongoose.model("Product", productSchema);
