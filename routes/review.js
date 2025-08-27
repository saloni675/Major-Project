const express = require("express");
const router = express.Router({mergeParams: true});
const wrapAsync = require("../utils/Wrapasync.js");
const Review = require("../models/review.js");
const ExpressError = require("../utils/ExpressError.js");
const Listing = require("../models/listing.js");
const {validateReview, isLoggedin, isReviewAuthor} = require("../middleware.js");
const reviewController = require("../controllers/reviews.js");

//review route
router.post("/" ,validateReview,isLoggedin, wrapAsync(reviewController.createReview));

//delete review route
router.delete("/:reviewId" ,isLoggedin , isReviewAuthor, wrapAsync(reviewController.destroyReview));

module.exports = router;