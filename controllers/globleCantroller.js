const path = require("path");
const fs = require("fs");
const multer = require("multer");
const Product = require("../models/ProductModels");



// Ensure uploads directory exists
const uploadDir = path.join(__dirname, "../uploads");
if (!fs.existsSync(uploadDir)) {
  fs.mkdirSync(uploadDir, { recursive: true });
}

// Multer setup
const storage = multer.diskStorage({
  destination: uploadDir,
  filename: (req, file, cb) => {
    const uniqueName =
      `${Date.now()}-${Math.floor(Math.random() * 1e6)}${path.extname(file.originalname)}`;
    cb(null, uniqueName);
  },
});

const fileFilter = (req, file, cb) => {
  const allowed = ["image/jpeg", "image/png", "image/webp", "image/jpg", "image/avif"];
  if (!allowed.includes(file.mimetype.toLowerCase())) {
    return cb(new Error("Invalid file type. Only JPEG, PNG, WebP, and AVIF are allowed."));
  }
  cb(null, true);
};

const upload = multer({
  storage,
  limits: { fileSize: 70 * 1024 * 1024 }, // 70 MB
  fileFilter,
}).array("Img", 999);

// Controller function
const uploadImages = (req, res) => {
  upload(req, res, (err) => {
    if (err) return res.status(400).json({ success: false, message: err.message });
    if (!req.files?.length) {
      return res.status(400).json({ success: false, message: "No files uploaded" });
    }

    const files = req.files.map((file) => ({
      filename: file.filename,
      url: `/uploads/${file.filename}`, // public URL
      mimetype: file.mimetype,
      size: file.size,
    }));

    res.status(200).json({
      success: true,
      message: "Files uploaded successfully",
      files,
    });
  });
};





module.exports = { uploadImages };
