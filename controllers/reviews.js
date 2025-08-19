const Review = require("../models/review");
const Listing = require("../models/listing");

// Create a new review
module.exports.createReview = async (req, res) => {
    const listing = await Listing.findById(req.params.id);
    const { rating, comment } = req.body;

    const review = new Review({
        rating,
        comment,
        author: req.user._id
    });

    listing.reviews.push(review);
    await review.save();
    await listing.save();

    req.flash("success", "New review is created!");
    res.redirect(`/listings/${listing._id}`);
};

// Delete an existing review
module.exports.destroyReview = async (req, res) => {
    const { id, reviewId } = req.params;

    await Listing.findByIdAndUpdate(id, { $pull: { reviews: reviewId } });
    await Review.findByIdAndDelete(reviewId);

    req.flash("success", "Review deleted!");
    res.redirect(`/listings/${id}`);
};
