const Booking = require("../models/bookings.model");


exports.getBookings = async (req, res) => {
  const email = req.query.email;
  const list = email ? await Booking.find({ customerEmail: email }) : await Booking.find({});
  res.json(list);
};

exports.getBooking = async (req, res) => {
  const found = await Booking.findOne({ id: req.params.id });
  if (!found) return res.status(404).json({ error: "Not found" });
  res.json(found);
};

exports.getAttachments = async (req, res) => {
  const found = await Booking.findOne({ id: req.params.id });
  if (!found) return res.status(404).json({ error: "Not found" });
  res.json({ attachments: found.attachments || [] });
};




// --- CREATE BOOKING ---
exports.createBooking = async (req, res) => {
  try {
    const { id, customerEmail, phone, address, status, attachments } = req.body;

    if (!id || !customerEmail) {
      return res.status(400).json({ error: "id and customerEmail are required" });
    }

    const existing = await Booking.findOne({ id });
    if (existing) {
      return res.status(400).json({ error: "Booking ID already exists" });
    }

    const booking = await Booking.create({
      id,
      customerEmail,
      phone,
      address,
      status: status || "pending",
      attachments: attachments || []
    });

    res.json(booking);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// --- ADD ATTACHMENT ---
exports.addAttachment = async (req, res) => {
  try {
    const bookingId = req.params.id;
    const { file } = req.body;  // file = "filename.pdf" or any string

    if (!file) {
      return res.status(400).json({ error: "file is required" });
    }

    const booking = await Booking.findOne({ id: bookingId });

    if (!booking) {
      return res.status(404).json({ error: "Booking not found" });
    }

    booking.attachments.push(file);
    await booking.save();

    res.json({
      message: "Attachment added",
      booking
    });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

