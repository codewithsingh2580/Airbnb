const express = require("express");
const router = express.Router();
const wrapAsync = require("../utils/wrapAsync.js");
const { isLoggedIn, isOwner, validateListing } = require("../middleware.js");
const listingControllers = require("../controllers/listing.js");
const ExpressError = require("../utils/ExpressError.js");
const multer = require("multer");
const { storage } = require("../cloudConfig.js");
const upload = multer({ storage });

router
    .route("/")
    .get(wrapAsync(listingControllers.index))
    .post(
        isLoggedIn,
        upload.single("listing[image]"),
        validateListing,
        wrapAsync(listingControllers.createListing),
    );

// Bad ids get a 404 instead of a server error
router.param("id", (req, res, next, id) =>
    /^[a-f\d]{24}$/i.test(id) ? next() : next(new ExpressError(404, "Listing not found")),
);

// New Route
router.get("/new", isLoggedIn, listingControllers.renderNewForm);

router
    .route("/:id")
    .get(wrapAsync(listingControllers.showListing))
    .put(
        isLoggedIn,
        isOwner,
        upload.single("listing[image]"),
        validateListing,
        wrapAsync(listingControllers.updateListing),
    )
    .delete(isLoggedIn, isOwner, wrapAsync(listingControllers.destroyListing));

// Edit Route
router.get("/:id/edit", isLoggedIn, isOwner, wrapAsync(listingControllers.renderEditForm));

module.exports = router;
