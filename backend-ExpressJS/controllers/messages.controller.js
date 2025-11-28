const Message = require("../models/messages.model");
const Booking = require("../models/bookings.model");

// GET all messages for a specific booking
exports.getMessages = async (req, res) => {
  try {
    const bookingId = req.params.id;

    // ensure booking exists
    const booking = await Booking.findOne({ id: bookingId });
    if (!booking) {
      return res.status(404).json({ error: "Booking not found" });
    }

    const msgs = await Message.find({ bookingId }).sort({ createdAt: 1 });

    res.json(msgs);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// SEND message to specific booking
exports.sendMessage = async (req, res) => {
  try {
    const bookingId = req.params.id;
    const { from, text } = req.body;

    if (!from || !text) {
      return res.status(400).json({ error: "from and text required" });
    }

    // check if booking exists
    const booking = await Booking.findOne({ id: bookingId });
    if (!booking) {
      return res.status(404).json({ error: "Booking not found" });
    }

    const message = await Message.create({
      bookingId,
      from,
      text
    });

    res.json(message);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};
