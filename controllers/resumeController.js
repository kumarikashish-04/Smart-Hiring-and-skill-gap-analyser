const Resume = require("../models/Resume");

exports.uploadResume = async (req, res) => {

    console.log("📄 Resume Upload API Hit");

    try {

        console.log("Uploaded File:", req.file);

        const resume = await Resume.create({
            userId: req.body.userId,
            filePath: req.file.path,
            extractedSkills: []
        });

        console.log("✅ Resume Saved");

        res.json(resume);

    } catch (error) {
        console.log("❌ Resume Upload Error", error);
    }
};
