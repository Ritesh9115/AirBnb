const Listing = require("../models/listing");
const NodeGeocoder = require('node-geocoder');
const options = {
    provider: "opencage",
    apiKey: process.env.OPENCAGE_API_KEY, // from your .env
};
const geocoder = NodeGeocoder(options);

// module.exports.index = async (req, res) => {
//     const { category } = req.query;
//     let listings = category ? await Listing.find({ category }) : await Listing.find({});

//     const alllisting = await Listing.find({});
//     res.render("listings/index.ejs", { alllisting });
// }

module.exports.index = async (req, res) => {
  const { category } = req.query;
  const { location } = req.query;

  let listings;
  if (category) {
    listings = await Listing.find({ category });
    return res.render("listings/index.ejs", { alllisting: listings});
  };
  if(location){
    let filter;
    filter = new RegExp(location, "i");
    listings = await Listing.find({ location: filter });
    return res.render("listings/index.ejs", { alllisting: listings});
  };
    listings = await Listing.find({});

  res.render("listings/index.ejs", { alllisting: listings});
};

// module.exports.index = async (req, res) => {
//     const { category } = req.query;
//     const alllisting = category 
//         ? await Listing.find({ category })  // only filtered listings
//         : await Listing.find({});           // all listings if no filter

//     res.render("listings/index.ejs", { alllisting, selectedCategory: category });
// }

module.exports.new = (req, res) => {
    res.render("listings/new.ejs");
}


module.exports.postnew = async (req, res, next) => {
    try {
        let url = req.file.path;
        let filename = req.file.filename;
        const geoData = await geocoder.geocode(req.body.listing.location);

        if (!geoData || geoData.length === 0) {
            req.flash("error", "Could not find that location.");
            return res.redirect("/listing/new");
        }

        const newlisting = new Listing(req.body.listing);
        newlisting.owner = req.user._id;
        newlisting.image = { url, filename };
        newlisting.geometry = {
            type: "Point",
            coordinates: [geoData[0].longitude, geoData[0].latitude], // [lng, lat]
        };

        console.log("Saved coordinates:", newlisting.geometry.coordinates);


        await newlisting.save();
        req.flash("success", "New listing created Successfully...");
        res.redirect("/listing");
    }
    catch (err) {
        console.error(err);
        next(err);
    }
}



module.exports.show = async (req, res) => {
    let { id } = req.params;
    const list = await Listing.findById(id).populate({
        path: "review", populate: {
            path: "author",
        }
    }).populate("owner");
    if (!list) {
        req.flash("error", "Listing did not exists");
        return res.redirect("/listing");
    }
    // console.log(list);
    res.render("listings/show.ejs", { list });
}
module.exports.edit = async (req, res) => {

    let { id } = req.params;
    const list = await Listing.findById(id);
    if (res.locals.currUser && !list.owner._id.equals(res.locals.currUser._id)) {
        req.flash("error", "You dont have acess to write it");
        return res.redirect(`/listing/${id}`);
    }
    let ogimage = list.image.url;
    ogimage.replace("/upload", "/upload/h_300,w_250");
    if (!list) {
        req.flash("error", "Listing did not exists");
        return res.redirect("/listing");
    }
    res.render("listings/edit.ejs", { list, ogimage });
}
module.exports.putedit = async (req, res) => {
    let { id } = req.params;
    let list = await Listing.findById(id);
    let url = req.file.path;
    let filename = req.file.filename;
    if (res.locals.currUser && !list.owner._id.equals(res.locals.currUser._id)) {
        req.flash("error", "You dont have acess to write it");
        return res.redirect(`/listing/${id}`);
    }
    let updated = await Listing.findByIdAndUpdate(id, { ...req.body.listing });
    if (req.file) {
        updated.image = {
            url: req.file.path,
            filename: req.file.filename
        };
        await updated.save();
    }
    req.flash("success", "listing Updated Successfully...");
    res.redirect(`/listing/${id}`);
}

module.exports.delete = async (req, res) => {
    let { id } = req.params;
    let list = await Listing.findById(id);
    if (res.locals.currUser && !list.owner._id.equals(res.locals.currUser._id)) {
        req.flash("error", "You dont have acess to write it");
        return res.redirect(`/listing/${id}`);
    }
    const del = await Listing.findByIdAndDelete(id);
    console.log(del);
    req.flash("success", "Listing Deleted Successfully...");
    res.redirect("/listing");
}