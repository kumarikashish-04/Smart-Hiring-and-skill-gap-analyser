const mongoose = require("mongoose");

const jobSchema = new mongoose.Schema({
    title: String,
    skillsRequired: [String],
    description: String
});

console.log("📦 Job Model Loaded");

module.exports = mongoose.model("Job", jobSchema);
