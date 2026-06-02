const express = require("express");
const router = express.Router();
const { auth, isAdmin } = require("../middleware/auth");

const {
  signup,
  login,
  getAllEmployees
} = require("./user.controller");

// Auth Routes
router.post("/signup", signup);
router.post("/login", login);
router.get("/getAllEmployees", auth,isAdmin ,getAllEmployees)

module.exports = router;