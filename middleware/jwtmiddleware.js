const jwt = require("jsonwebtoken");

const jwtMiddleware = (req, res, next) => {
  console.log("Inside JWT middleware");

  const authHeader = req.headers.authorization;
  if (!authHeader) {
    return res.status(403).json({ message: "Authorization header missing" });
  }

  // Expect format: "Bearer <token>"
  const token = authHeader.split(" ")[1];
  if (!token) {
    return res.status(403).json({ message: "Token missing" });
  }

  try {
    const decoded = jwt.verify(token, process.env.JWTSecretKey);
    req.user = decoded; // attach decoded payload (id, email, etc.)
    next();
  } catch (err) {
    return res.status(401).json({ message: "Invalid token", error: err.message });
  }
};

module.exports = jwtMiddleware;
