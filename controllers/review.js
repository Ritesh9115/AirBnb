const Review = require("../models/review");
const Listing = require("../models/listing");

module.exports.new = async(req,res) => {
    let {id} = req.params;
    let listing = await Listing.findById(req.params.id);
    let newReview = new Review(req.body.review);
    newReview.author = req.user._id;
    console.log(newReview);
    listing.review.push(newReview);
    await newReview.save();
    await listing.save();
     console.log("new review saved");
     req.flash("success","New Review created Successfully...");
     res.redirect(`/listing/${id}`);
}
module.exports.delete =async(req,res) => {
    let {id , reviewid} = req.params;
    let review = await Review.findById(reviewid);
    if(!review.author.equals(res.locals.currUser._id)){
        req.flash("error", "You dont have acess to delete it");
        return res.redirect(`/listing/${id}`);
    }
    await Listing.findByIdAndUpdate(id, {$pull: {review: reviewid}});
    await Review.findByIdAndDelete(reviewid);
    req.flash("success","Review Deleted Successfully...");
    res.redirect(`/listing/${id}`);
}
module.exports.edit =async (req, res) => {
    let { id, reviewid } = req.params;
    let review = await Review.findById(reviewid);

    if (res.locals.currUser && !review.author.equals(res.locals.currUser._id)) {
        req.flash("error", "You don't have access to edit this review");
        return res.redirect(`/listing/${id}`);
    }

    await Review.findByIdAndUpdate(reviewid, { ...req.body.review });
    req.flash("success", "Review Updated Successfully...");
    res.redirect(`/listing/${id}`);
}