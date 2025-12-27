const mongoose = require("mongoose");
const Schema = mongoose.Schema;
const Review = require("./review.js");
const listingSchema = new Schema({
    title: {
        type: String,
        required: true,
    },
    description: {
        type: String,
        required: true,
    },
    image : {
        url:String,
        filename:String,
    },
    price: Number,
    location: String,

    country: String,
    review: [{
        type: Schema.Types.ObjectId,
        ref: "review"
}],
    owner: {
        type: Schema.Types.ObjectId,
        ref: "User",
    },
    geometry: {
        type: {
            type: String,        // Must be 'Point'
            enum: ['Point'],     // 'Point' is the only valid type here
            required: true
        },
        coordinates: {
            type: [Number],      // [longitude, latitude]
            required: true
        }
    },
    category:{
        type: String,
        enum: ["Trending","Rooms","Iconic Cities","Mountain","Castle","Amazing Pools","Farms","Camping","Forest","Arctic","Beach","Luxury","Adventure","Heritage","Romantic"],
    }

});

listingSchema.post("findOneAndDelete" , async(listing )=>{
    if(listing){
        await Review.deleteMany({_id: {$in: listing.reviews }});
    }
})

const Listing = mongoose.model("Listing",listingSchema);
module.exports = Listing;