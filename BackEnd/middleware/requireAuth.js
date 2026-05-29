const jwt = require("jsonwebtoken");
const User = require("../models/userModel");
const requireAuth = async (req, res, next) => {
  const { authorization } = req.headers;

  if (!authorization) {
    res.status(401).json({ error: "authorization token required" });
    return;
  }

  const token = authorization.split(" ")[1];

  try {
    const { _id } = jwt.verify(token, process.env.SECRET);
    req.user = await User.findOne({ _id }).select("_id");
    console.log(req.user);
    if (!req.user) {
      res.status(401).json({ error: "there is no user" });
    } else {
      next();
    }
  } catch (error) {
    res.status(401).json({ error: "request is not authorized" });
  }
};

module.exports = requireAuth;
