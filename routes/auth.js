const express = require("express");
const router = express.Router();
const User = require("../models/User");

router.get("/login", (req, res) => {
    res.render("login");
});

router.post("/login", async (req, res) => {
    const { username, password } = req.body;

    const user = await User.findOne({ username, password });

    if (!user) return res.send("Invalid");

    req.session.user = user;
    res.redirect("/products");
});

module.exports = router;