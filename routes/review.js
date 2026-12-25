const express = require("express");
const routes = express.Router({ mergeParams: true });
const wrapAsync = require("../utils/wrapAsync.js");
const { validateReview, isLoggedIn, isReviewAuthor } = require("../middleware.js");
const reviewControllers = require("../controllers/review.js");

// Create Review routes
routes.post("/", isLoggedIn, validateReview, wrapAsync(reviewControllers.createReview));

/// Review Delete
routes.delete("/:reviewid", isLoggedIn, isReviewAuthor, wrapAsync(reviewControllers.destroyReview));

module.exports = routes;
