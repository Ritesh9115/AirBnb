const express = require("express");
const router = express.Router();
const Listing = require("../models/listing");
const { isLoggedIn } = require("../middleware.js");
const list = require("../controllers/listing.js");
const multer  = require('multer');
const {storage} = require("../cloudconfig.js");
const upload = multer({ storage });

router.get("/", list.index);

router.route("/new")
.get( isLoggedIn, list.new)
.post( isLoggedIn,upload.single('listing[image]'), list.postnew);


router.route("/:id")
.get( list.show)
.put( isLoggedIn,upload.single('listing[image]'), list.putedit)
.delete( isLoggedIn, list.delete);

router.get("/:id/edit", isLoggedIn, list.edit);

//edit
// router.put("/:id", isLoggedIn, list.putedit);

// router.delete("/:id", isLoggedIn, list.delete);

// index route

//new route
// router.get("/new", isLoggedIn, list.new);
// router.post("/new", isLoggedIn, list.postnew);

// show route
// router.get("/:id", list.show);

module.exports = router;