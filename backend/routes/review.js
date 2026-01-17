const express = require("express");
const router = express.Router({ mergeParams: true });

const Listing = require("../models/listing.js");
const Review = require("../models/review.js");

const wrapAsync = require("../utils/wrapAsync.js");
const ExpressError = require("../utils/ExpressError.js");
const { reviewSchema } = require("../schema.js");

const { isLoggedIn } = require("../middleware.js");

// ✅ Validate Review
const validateReview = (req, res, next) => {
  const data = req.body.review || req.body;

  let { error } = reviewSchema.validate(data);
  if (error) {
    let msg = error.details.map((el) => el.message).join(",");
    throw new ExpressError(400, msg);
  }
  next();
};

// ✅ POST Review
router.post(
  "/",
  isLoggedIn,
  validateReview,
  wrapAsync(async (req, res) => {
    const listing = await Listing.findById(req.params.id);
    if (!listing) throw new ExpressError(404, "Listing not found");

    const reviewData = req.body.review || req.body;
    const newReview = new Review(reviewData);

    // optional: save author
    if (req.user) {
      newReview.author = req.user._id;
    }

    listing.reviews.push(newReview);

    await newReview.save();
    await listing.save();

    res.status(201).json({
      success: true,
      message: "New review created!",
      data: newReview,
    });
  })
);

// ✅ DELETE Review
router.delete(
  "/:reviewId",
  isLoggedIn,
  wrapAsync(async (req, res) => {
    const { id, reviewId } = req.params;

    const listing = await Listing.findById(id);
    if (!listing) throw new ExpressError(404, "Listing not found");

    await Listing.findByIdAndUpdate(id, { $pull: { reviews: reviewId } });
    const deletedReview = await Review.findByIdAndDelete(reviewId);

    if (!deletedReview) throw new ExpressError(404, "Review not found");

    res.json({
      success: true,
      message: "Review deleted!",
      data: deletedReview,
    });
  })
);

module.exports = router;
