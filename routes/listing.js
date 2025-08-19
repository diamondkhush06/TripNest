const express = require("express");
const app = express();
const router = express.Router();
const Listing=require("../models/listing.js"); // ← You missed this import
const wrapAsync= require("../utils/wrapAsyc.js");// ← also correct the path if needed
app.set("view engine", "ejs");
const path = require("path");
const methodOverride = require("method-override");
app.set("views", path.join(__dirname, "views"));
app.use(express.static(path.join(__dirname, '/public')));
app.use(express.urlencoded({ extended: true }));
app.use(methodOverride("_method"));
const {isLoggedIn, isOwner}=require("../middleware.js");
const multer=require('multer');
const {storage}=require("../cloudConfig.js");
const upload=multer({storage});// now multer will upload files on cloud
const listingController= require("../controllers/listings.js");

//Index Route
router.get("/", wrapAsync(listingController.index));

//New Route-->will take u to the form
router.get("/new", isLoggedIn, listingController.renderNewForm);

//Show Route
router.get("/:id", wrapAsync(listingController.showListing));


//Create Route
router.post(
  "/",
  isLoggedIn,
  upload.single("listing[image]"), // 'image' must match the form input name
  wrapAsync(listingController.createListing)
);

// the added data is in javascipt object listing

//Edit Route-->take it to edit page
router.get("/:id/edit", isLoggedIn, isOwner, wrapAsync(listingController.renderEditForm));

//Update Route-->actual upadate and take back to main
router.put(
  "/:id",
  isLoggedIn,
  isOwner,
  upload.single("listing[image]"), // 💡 important for edit form
  wrapAsync(listingController.updateListing)
);



//Delete Route
router.delete("/:id", isLoggedIn, isOwner, wrapAsync(listingController.deleteListing));

// client and server side error handling
router.use((err, req, res, next) => {
  const { statusCode = 500 } = err;
  if (!err.message) err.message = "Something went wrong!";
  res.status(statusCode).render("error.ejs", { err });
});


module.exports=router;