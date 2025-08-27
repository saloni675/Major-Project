const express = require("express");
const router = express.Router();
const wrapAsync = require("../utils/Wrapasync.js");
const Listing = require("../models/listing.js");
const {isLoggedin, isOwner , validateListing} = require("../middleware.js");
const listingController = require("../controllers/listing.js");
const multer  = require('multer');
const { storage } = require("../cloudconfig.js");
const upload = multer({ storage });


router
.route("/")
.get(wrapAsync(listingController.index))
.post(
  isLoggedin, 
    validateListing,
  upload.single("listing[image]"),
  wrapAsync(listingController.createListing));

//new route 
router.get("/new" , isLoggedin, listingController.renderNewForm);

router
.route("/:id")
.get(wrapAsync(listingController.showListing)) // show a listing
.put(isLoggedin, isOwner,  upload.single("listing[image]"),validateListing,
wrapAsync(listingController.updateListing))
.delete(isLoggedin, isOwner, wrapAsync(listingController.destroyListing));

// edit form route
router.get("/:id/edit", isLoggedin, isOwner, wrapAsync(listingController.renderEditForm));

  
module.exports = router;
