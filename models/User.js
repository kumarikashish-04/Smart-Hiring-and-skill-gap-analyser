const mongoose = require("mongoose");

const userSchema = new mongoose.Schema({
    name: String,
    email: String,
    password: String,
    role: String
});

console.log("📦 User Model Loaded");

module.exports = mongoose.model("User", userSchema);
