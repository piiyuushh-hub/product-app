const mongoose = require("mongoose");

const productSchema = new mongoose.Schema({
    productName: { type: String, required: true, trim: true },
    price: { type: Number, required: true },
    description: { type: String },
}, { timestamps: true });

module.exports = mongoose.model("Product", productSchema);