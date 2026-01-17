const express = require("express");
const router = express.Router();

const User = require("../models/user.js");
const wrapAsync = require("../utils/wrapAsync.js");
const passport = require("passport");
const ExpressError = require("../utils/ExpressError.js");

// ✅ SIGNUP (Register)
router.post(
  "/signup",
  wrapAsync(async (req, res) => {
    try {
      const { username, email, password } = req.body;

      if (!username || !email || !password) {
        throw new ExpressError(400, "All fields are required");
      }

      const newUser = new User({ username, email });
      const registeredUser = await User.register(newUser, password);

      // auto login after signup
      req.login(registeredUser, (err) => {
        if (err) {
          return res.status(500).json({
            success: false,
            message: "Signup done but login failed",
          });
        }

        return res.status(201).json({
          success: true,
          message: "Signup successful",
          user: {
            _id: registeredUser._id,
            username: registeredUser.username,
            email: registeredUser.email,
          },
        });
      });
    } catch (error) {
      res.status(400).json({
        success: false,
        message: error.message,
      });
    }
  })
);

// ✅ LOGIN
router.post("/login", (req, res, next) => {
  passport.authenticate("local", (err, user, info) => {
    if (err) return next(err);

    if (!user) {
      return res.status(401).json({
        success: false,
        message: "Invalid username/email or password",
      });
    }

    req.logIn(user, (err) => {
      if (err) return next(err);

      return res.json({
        success: true,
        message: "Login successful",
        user: {
          _id: user._id,
          username: user.username,
          email: user.email,
        },
      });
    });
  })(req, res, next);
});

// ✅ LOGOUT
router.post("/logout", (req, res, next) => {
  req.logout((err) => {
    if (err) return next(err);

    // session destroy optional
    req.session.destroy(() => {
      res.clearCookie("connect.sid"); // default session cookie name
      return res.json({
        success: true,
        message: "Logged out successfully",
      });
    });
  });
});

// ✅ Get Current Logged In User (IMPORTANT FOR React)
router.get("/me", (req, res) => {
  if (!req.isAuthenticated()) {
    return res.status(401).json({
      success: false,
      message: "Not logged in",
    });
  }

  res.json({
    success: true,
    user: req.user,
  });
});

module.exports = router;