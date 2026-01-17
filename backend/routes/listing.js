const express = require("express");
const router = express.Router();

const Listing = require("../models/listing.js");
const wrapAsync = require("../utils/wrapAsync.js");
const ExpressError = require("../utils/ExpressError.js");

const { listingSchema } = require("../schema.js");
const { isLoggedIn } = require("../middleware.js");

const multer = require("multer");
const { storage } = require("../cloudConfig.js");
const upload = multer({ storage });

// ✅ Validate Listing
const validateListing = (req, res, next) => {
  // In React API: data should come in req.body (not req.body.listing always)
  const data = req.body.listing || req.body;

  let { error } = listingSchema.validate(data);
  if (error) {
    let msg = error.details.map((el) => el.message).join(",");
    throw new ExpressError(400, msg);
  }
  next();
};

// ✅ GET all listings (Index)
router.get(
  "/",
  wrapAsync(async (req, res) => {
    const allListings = await Listing.find({});
    res.json({
      success: true,
      count: allListings.length,
      data: allListings,
    });
  })
);

// ✅ CREATE listing
router.post(
  "/",
  isLoggedIn,
  upload.single("image"), // React side will send "image"
  validateListing,
  wrapAsync(async (req, res) => {
    const data = req.body.listing ? req.body.listing : req.body;

    const newListing = new Listing(data);

    // owner
    newListing.Owner = req.user._id;

    // image upload
    if (req.file) {
      newListing.image = {
        url: req.file.path,
        filename: req.file.filename,
      };
    }

    await newListing.save();

    res.status(201).json({
      success: true,
      message: "New listing created!",
      data: newListing,
    });
  })
);

// ✅ GET single listing (Show)
router.get(
  "/:id",
  wrapAsync(async (req, res) => {
    const { id } = req.params;

    const listing = await Listing.findById(id).populate("reviews");
    if (!listing) {
      throw new ExpressError(404, "Listing not found");
    }

    res.json({
      success: true,
      data: listing,
    });
  })
);

// ✅ UPDATE listing
router.put(
  "/:id",
  isLoggedIn,
  upload.single("image"),
  validateListing,
  wrapAsync(async (req, res) => {
    const { id } = req.params;
    const data = req.body.listing ? req.body.listing : req.body;

    let listing = await Listing.findByIdAndUpdate(id, data, { new: true });

    if (!listing) {
      throw new ExpressError(404, "Listing not found");
    }

    if (req.file) {
      listing.image = {
        url: req.file.path,
        filename: req.file.filename,
      };
      await listing.save();
    }

    res.json({
      success: true,
      message: "Listing updated!",
      data: listing,
    });
  })
);

// ✅ DELETE listing
router.delete(
  "/:id",
  isLoggedIn,
  wrapAsync(async (req, res) => {
    const { id } = req.params;

    const deletedListing = await Listing.findByIdAndDelete(id);

    if (!deletedListing) {
      throw new ExpressError(404, "Listing not found");
    }

    res.json({
      success: true,
      message: "Listing deleted!",
      data: deletedListing,
    });
  })
);

module.exports = router;
