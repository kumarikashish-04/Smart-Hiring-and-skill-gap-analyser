const User = require("../model/User");
const Job = require("../model/Job");
const calculateGap = require("../utils/skillGapCalculator");

exports.getSkillGap = async (req, res) => {
  try {
    const user = await User.findById(req.params.userId);
    const job = await Job.findById(req.params.jobId);

    if (!user || !job) {
      return res.status(404).json({ error: "User or Job not found" });
    }

    const result = calculateGap(
      user.skills,
      job.requiredSkills
    );

    res.json(result);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};
