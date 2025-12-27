const User = require("../models/user.js");
const passport = require("passport");

module.exports.signup = async (req, res) => {
    try {
        let { username, email, password } = req.body;
        const newUser = new User({ email, username });
        const regUser = await User.register(newUser, password);
        console.log(regUser);
        req.login(regUser, (err) => {
            if (err) {
                return next(err);
            }
            req.flash("Success", "Welcome to Discover World");
            res.redirect("/lisitngs");
        })
    } catch (e) {
        req.flash("error", e);
        res.redirect("/signup");
    }
}

module.exports.renderlogin = (req, res) => {
    res.render("users/login.ejs");
}
module.exports.login = async (req, res) => {
    req.flash("success", "Welcome back to Discover World");
    let redirectUrl = res.locals.redirectUrl || "/listing";
    delete req.session.returnTo; 
    res.redirect(redirectUrl);
}
module.exports.logout = (req, res) => {
    req.logout((err) => {
        if (err) {
            next(err);
        }
        req.flash("success", "You are successfully logged out");
        res.redirect("/listing");
    })
}

module.exports.signupform = (req, res) => {
    res.render("users/signup.ejs");
}