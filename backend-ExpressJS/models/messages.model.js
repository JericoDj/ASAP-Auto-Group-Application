const mongoose = require("mongoose");

const MessageSchema = new mongoose.Schema(
  {
    bookingId: { type: String, required: true },  // link to booking
    from: { type: String, required: true },
    text: { type: String, required: true },
    createdAt: { type: Date, default: Date.now }
  },
  { timestamps: true }
);

module.exports = mongoose.model("Message", MessageSchema);
