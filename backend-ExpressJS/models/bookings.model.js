const mongoose = require("mongoose");

const BookingSchema = new mongoose.Schema(
  {
    id: { type: String, required: true, unique: true },
    customerEmail: String,
    phone: String,
    address: String,
    status: String,
    attachments: [String],
  },
  { timestamps: true }
);

module.exports = mongoose.model("Booking", BookingSchema);