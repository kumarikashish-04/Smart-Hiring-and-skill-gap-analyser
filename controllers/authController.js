const User = require("../models/User");

exports.registerUser = async (req, res) => {
    console.log("🚀 Register API Hit");

    try {
        const { name, email, password } = req.body;

        console.log("User Data:", req.body);

        const user = await User.create({
            name,
            email,
            password,
            role: "candidate"
        });

        console.log("✅ User Created", user);

        res.json(user);

    } catch (error) {
        console.log("❌ Error in Register", error);
    }
};
