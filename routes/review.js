const express = require("express");
const router = express.Router({ mergeParams: true });
const Review = require("../models/review");
const Listing = require("../models/listing");
const { isLoggedIn } = require("../middleware");
const review = require("../controllers/review.js");

router.post("/",isLoggedIn, review.new)
router.delete("/:reviewid",isLoggedIn, review.delete);

router.put("/:reviewid", isLoggedIn, review.edit);

module.exports = router;