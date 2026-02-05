const multer = require("multer");

console.log("📂 Upload Middleware Loaded");

const storage = multer.diskStorage({
    destination: (req, file, cb) => {
        cb(null, "uploads/");
    },
    filename: (req, file, cb) => {
        cb(null, Date.now() + file.originalname);
    }
});

module.exports = multer({ storage });
