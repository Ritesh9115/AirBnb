require('dotenv').config();
const express = require("express");
const app = express();
const mongoose = require("mongoose");
const path = require("path");
const methodoverride = require("method-override");
const ejsmate = require("ejs-mate");
const { error } = require("console");
const expressError = require("./utils/expressError");
const listings = require("./routes/listing.js");
const reviews = require("./routes/review.js");
const userrouter = require("./routes/user.js");
const session = require("express-session");
const flash = require("connect-flash");
const passport = require("passport");
const localStrategy = require("passport-local");
const User = require("./models/user.js");
const multer  = require('multer');
const upload = multer({ dest: 'uploads/' });

app.use(flash());
app.engine("ejs", ejsmate);
app.set("view engine" , "ejs");
app.set("views",path.join(__dirname,"views"));
app.use(express.urlencoded({extended:true}));
app.use(methodoverride("_method"));
app.use(express.static(path.join(__dirname,"/public")));

const sessionoption = {
    secret: "yaarterapagalhai",
    resave: false,
    saveUninitialized: true,
    Cookie:{
        expires: Date.now() + (7*24*60*60*1000),
         maxAge: 7*24*60*60*1000,
         httpOnly: true,
    }
};

app.use(session(sessionoption));

app.use(passport.initialize());
app.use(passport.session());
passport.use(new localStrategy(User.authenticate())); 

passport.serializeUser(User.serializeUser());
passport.deserializeUser(User.deserializeUser());


async function main() {
    await mongoose.connect("mongodb://localhost:27017/Discover_World")
}
main().then(() => {
    console.log("Connected to db");
}).catch((err) => {
    console.log(err); 
})

app.use((req, res, next)=>{
    res.locals.success = req.flash("success");
    res.locals.error = req.flash("error");
    res.locals.currUser = req.user; 
    next();
})

app.use("/listing" ,listings);
app.use("/listing/:id/review" ,reviews);
app.use("/" ,userrouter);

app.listen(8080, () => {
    console.log("Server is Listening....");
});

// app.get("/", (req, res) => {
//     res.render("root.ejs");
// });

app.use((req,res,next)=>{
    next(new expressError(404, "Page not found!"));
})
app.use((err, req, res , next)=>{
    let {statusCode = 500 , message} = err ;
    res.status(statusCode).render("error/error.ejs",{statusCode,message});
    // res.status(statusCode).send(message);
});