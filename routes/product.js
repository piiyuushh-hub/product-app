const express = require("express");
const router = express.Router();
const Product = require("../models/Product");

router.get("/", async (req, res) => {
    const products = await Product.find();
    res.render("products", { products });
});


router.get("/:id/edit", async (req, res) => {
    const product = await Product.findById(req.params.id);
    res.render("edit", { product });
});

router.post("/:id/edit", async (req, res) => {
    const { price, description } = req.body;

    await Product.findByIdAndUpdate(req.params.id, {
        price,
        description
    });

    res.redirect("/products");
});

module.exports = router;