const express = require("express");
const router = express.Router();
const { logUser, signupUser } = require("../controller/userController");
router.post("/login", logUser);
router.post("/signup", signupUser);

module.exports = router;
