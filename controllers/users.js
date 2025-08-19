const User = require("../models/user.js");
const passport = require("passport");

// Show signup form
module.exports.renderSignupForm = (req, res) => {
  res.render("users/signup.ejs");
};

// Handle user signup
module.exports.signupUser = async (req, res, next) => {
  try {
    const { username, email, password } = req.body;

    const avatarUrl = `https://api.dicebear.com/7.x/thumbs/png?seed=${encodeURIComponent(username)}`;

    const newUser = new User({ email, username, avatar: avatarUrl });
    const registeredUser = await User.register(newUser, password);

    req.login(registeredUser, (err) => {
      if (err) return next(err);
      req.flash("success", "Welcome to Wanderlust!");
      res.redirect("/listings");
    });
  } catch (e) {
    req.flash("error", e.message);
    res.redirect("/signup");
  }
};

// Show login form
module.exports.renderLoginForm = (req, res) => {
  res.render("users/login.ejs");
};

// Handle user login
module.exports.loginUser = async (req, res) => {
  req.flash("success", "Welcome to Wanderlust! You are logged in.");
  res.redirect(res.locals.redirectUrl || "/listings");
};

// Handle user logout
module.exports.logoutUser = (req, res, next) => {
  req.logout(err => {
    if (err) return next(err);
    req.flash("success", "You are logged out!");
    res.redirect("/listings");
  });
};
