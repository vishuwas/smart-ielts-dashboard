const jwt = require("jsonwebtoken");
const SECRET_KEY = "smartieltssecret";

function authenticate(req, res, next) {
  const authHeader = req.headers.authorization;

  if (authHeader) {
    const token = authHeader.split(" ")[1];
    jwt.verify(token, SECRET_KEY, (err, user) => {
      if (err) return res.status(403).json({ message: "Invalid token" });
      req.user = user;
      next();
    });
  } else {
    res.status(401).json({ message: "Token missing" });
  }
}

module.exports = authenticate;
