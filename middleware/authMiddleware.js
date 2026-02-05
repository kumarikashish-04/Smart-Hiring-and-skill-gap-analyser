exports.verifyToken = (req, res, next) => {

    console.log("🔐 Auth Middleware Running");

    next();
};
