const express = require("express");
const router = express.Router();
const authController = require("../controllers/authController");

console.log("📍 Auth Routes Loaded");

router.post("/register", authController.registerUser);

module.exports = router;
