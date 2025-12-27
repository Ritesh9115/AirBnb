module.exports.isLoggedIn = (req,res,next)=> {
    if(!req.isAuthenticated()){
        let redirectUrl = req.originalUrl;
        if (redirectUrl.includes("_method=DELETE") || redirectUrl.includes("_method=PUT")) {
            redirectUrl = redirectUrl.split("?")[0];     // query params hata do
            redirectUrl = redirectUrl.split("/review")[0]; // review path bhi hata do
        }
        req.session.redirectUrl = redirectUrl;
        req.flash("error", "You Must be Logged In before create a new listing");
        return res.redirect("/login");
    }
    next();
}


module.exports.saveRedirect = (req,res,next)=>{
    if(req.session.redirectUrl){
        res.locals.redirectUrl = req.session.redirectUrl;
    }
    next();
}

