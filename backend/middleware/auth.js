const jwt = require("jsonwebtoken");
require("dotenv").config();

function auth(req, res, next) {

  const authHeader = req.header("Authorization");
  
  if (!authHeader) {
    return res.status(401).json({ msg: "No token, authorization denied" });
  }


  const tokenParts = authHeader.split(' ');
  

  if (tokenParts.length !== 2 || tokenParts[0] !== 'Bearer') {
      return res.status(401).json({ msg: "Token format must be 'Bearer <token>'" });
  }
  

  const token = tokenParts[1];

  try {

    const verified = jwt.verify(token, process.env.JWT_SECRET);
    req.user = verified.id;
    next();
  } catch (err) {

    res.status(401).json({ msg: "Invalid token" });
  }
}

module.exports = auth;