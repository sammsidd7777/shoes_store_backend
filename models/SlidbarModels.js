const mongoose = require("mongoose");

// Define schema for slider
const SliderSchema = new mongoose.Schema({
    sliderImg: {
        type: [String],     // Array of strings (image filenames or URLs)
        required: true      // Make it required if you want to ensure images are always provided
    }
}, { timestamps: true });   // Adds createdAt and updatedAt fields automatically

// Create the model from the schema
const Slider = mongoose.model('Slider', SliderSchema);

// Export the model for use in other files
module.exports = Slider;
