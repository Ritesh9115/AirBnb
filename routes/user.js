const express = require("express");
const router = express.Router();
const User = require("../models/user.js");
const passport = require("passport");
const {saveRedirect} = require("../middleware.js");
const user = require("../controllers/user.js");

router.route("/signup")
.get( user.signupform)
.post( user.signup);

// router.get("/signup", user.signupform);
// router.post("/signup", user.signup);

router.route("/login")
.get( user.renderlogin)
.post(saveRedirect, passport.authenticate("local", { failureRedirect: "/login", failureFlash: true }), user.login);

router.get("/logout", user.logout);

module.exports = router;