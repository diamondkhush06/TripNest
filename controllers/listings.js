const Listing = require("../models/listing");
const ExpressError = require("../utils/ExpressError");
const mbxGeocoding = require('@mapbox/mapbox-sdk/services/geocoding');
const mapToken = 'pk.eyJ1Ijoia2h1c2hpcm9rZGUyM2IiLCJhIjoiY21jbDV0ZWpmMDliYzJrczNvcHlsNmFueSJ9.piPGRiPwdwTVRMArikO3gg';
const geocodingClient = mbxGeocoding({ accessToken: mapToken });

// INDEX - List all
module.exports.index = async (req, res) => {
  const allListings = await Listing.find({});
  res.render("listings/index.ejs", { allListings });
};

// NEW - Show form
module.exports.renderNewForm = (req, res) => {
  res.render("listings/new.ejs");
};

// SHOW - Show details of one
module.exports.showListing = async (req, res) => {
  let { id } = req.params;
  const listing = await Listing.findById(id)
    .populate({
      path: "reviews",
      populate: {
        path: "author",
      },
    })
    .populate("owner");
    
  if (!listing) {
    req.flash("error", "Listing you requested does not exist");
    return res.redirect("/listings");
  }

  console.log(listing);
  res.render("listings/show.ejs", { listing });
};

//create
module.exports.createListing = async (req, res) => {
  if (!req.file) {
    req.flash("error", "No file uploaded");
    return res.redirect("/listings/new");
  }

  // Get geometry from Mapbox for coordinates
  const geoResponse = await geocodingClient
    .forwardGeocode({
      query: req.body.listing.location,
      limit: 1,
    })
    .send();

  let url = req.file.path;
  let filename = req.file.filename;
  const newListing = new Listing(req.body.listing);
  newListing.owner = req.user._id;
  newListing.image = { url, filename };

  // ✅ Add geometry from Mapbox response
  newListing.geometry = geoResponse.body.features[0].geometry;

  await newListing.save();
  req.flash("success", "New listing is created!");
  res.redirect("/listings");
};



// EDIT - Show edit form
module.exports.renderEditForm = async (req, res) => {
  let { id } = req.params;
  const listing = await Listing.findById(id);
  if (!listing) {
    req.flash("error", "Listing you requested for does not exist!");
    return res.redirect("/listings");
  }

  let originalImageUrl = listing.image.url;

  // Add resizing and blur effect
  originalImageUrl = originalImageUrl.replace(
  "/upload",
  "/upload/w_250,h_300,c_fit,e_blur:200"
);


  res.render("listings/edit.ejs", { listing, originalImageUrl });
};


// UPDATE - Actually update listing
module.exports.updateListing = async (req, res) => {
  let { id } = req.params;

  // Update other fields (title, price, etc.)
  let listing = await Listing.findByIdAndUpdate(id, { ...req.body.listing });

  // If new image was uploaded
  if (typeof req.file !== "undefined") {
    let url = req.file.path;
    let filename = req.file.filename;
    listing.image = { url, filename };
    await listing.save(); // Save updated image field
  }

  req.flash("success", "Listing Updated!");
  res.redirect(`/listings/${id}`);
};


// DELETE - Remove listing
module.exports.deleteListing = async (req, res) => {
  let { id } = req.params;
  let deletedListing = await Listing.findByIdAndDelete(id);
  console.log(deletedListing);
  req.flash("success", "Listing deleted!");
  res.redirect("/listings");
};
