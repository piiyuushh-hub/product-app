const express = require("express");
const mongoose = require("mongoose");
const session = require("express-session");
const passport = require("passport");

const app = express();

app.use(express.urlencoded({ extended: true }));
app.set("view engine", "ejs");

app.use(session({
    secret: "secret",
    resave: false,
    saveUninitialized: false
}));

app.use(passport.initialize());
app.use(passport.session());

mongoose.connect("mongodb://127.0.0.1:27017/test");

app.use("/", require("./routes/auth"));
app.use("/products", require("./routes/product"));

app.listen(3000, () => console.log("Server running"));
app.use(express.static("public"));