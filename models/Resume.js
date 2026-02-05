const mongoose = require("mongoose");

const resumeSchema = new mongoose.Schema({
    userId: String,
    filePath: String,
    extractedSkills: [String]
});

console.log("📦 Resume Model Loaded");

module.exports = mongoose.model("Resume", resumeSchema);
