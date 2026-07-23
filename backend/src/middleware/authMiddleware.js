const jwt = require("jsonwebtoken");

const authMiddleware = (req, res, next) => {
  console.log("Headers:", req.headers);

  try {
    const authHeader = req.headers.authorization;

    if (!authHeader) {
      return res.status(401).json({
        message: "No Authorization header",
      });
    }

    const token = authHeader.startsWith("Bearer ")
      ? authHeader.slice(7)
      : authHeader;

    console.log("Token:", token);

    const decoded = jwt.verify(token, process.env.JWT_SECRET);

    console.log("Decoded:", decoded);

    req.user = decoded;

    next();
  } catch (error) {
  console.log("JWT ERROR:");
  console.log(error);

  return res.status(401).json({
    message: error.message,
  });
}
};

module.exports = authMiddleware;