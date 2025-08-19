const express = require("express");
const router = express.Router();
const User = require("../models/user.js"); // Make sure the path is correct
const passport=require("passport");
const { saveRedirectUrl } = require("../middleware.js");
const userController = require("../controllers/users.js");
// GET: Show signup form
router.get("/signup", userController.renderSignupForm);
//
router.post("/signup", userController.signupUser);

// Login routes
router.get("/login", userController.renderLoginForm);
router.post(
  "/login",
  saveRedirectUrl,
  passport.authenticate("local", {
    failureRedirect: "/login",
    failureFlash: true
  }),
  userController.loginUser
);

// Logout route
router.get("/logout", userController.logoutUser);


module.exports = router;
