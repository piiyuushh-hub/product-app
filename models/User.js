const mongoose = require("mongoose");

const userSchema = new mongoose.Schema({
    age: { type: Number, required: true },
    phoneNumber: { type: String, required: true },
    gender: { type: String, required: true },
    username: String,
    password: String
});

module.exports = mongoose.model("User", userSchema);