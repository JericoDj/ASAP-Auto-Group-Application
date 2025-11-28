const express = require("express");
const router = express.Router();
const BookingsController = require("../controllers/bookings.controller");


// CREATE BOOKING
router.post("/", BookingsController.createBooking);

// ADD ATTACHMENT (optional)
router.post("/:id/attachments", BookingsController.addAttachment);

// DYNAMIC ROUTES
router.get("/", BookingsController.getBookings);
router.get("/:id/attachments", BookingsController.getAttachments);
router.get("/:id", BookingsController.getBooking);

module.exports = router;
