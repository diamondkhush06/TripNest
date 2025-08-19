const express = require("express");
const router = express.Router({mergeParams:true});
const wrapAsync= require("../utils/wrapAsyc.js");
const Review=require("../models/review.js");
const Listing=require("../models/listing.js");
const reviewController=require("../controllers/reviews.js");
const {isLoggedIn,isReviewAuthor } =require("../middleware.js");
//reviews--->new collection after listings
// POST route to create a new review
router.post("/", isLoggedIn, wrapAsync(reviewController.createReview));
// Delete Review Route
router.delete("/:reviewId", isLoggedIn, isReviewAuthor, wrapAsync(reviewController.destroyReview));

router.use((err, req, res, next) => {
  const { statusCode = 500 } = err;
  if (!err.message) err.message = "Something went wrong!";
  res.status(statusCode).render("error.ejs", { err });
});

module.exports=router;