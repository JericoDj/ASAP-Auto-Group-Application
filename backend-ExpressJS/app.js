const express = require("express");
const cors = require("cors");

const authRoutes = require("./routes/auth.routes");
const bookingRoutes = require("./routes/bookings.routes");
const messageRoutes = require("./routes/messages.routes");
const formRoutes = require("./routes/forms.routes");

const app = express();

app.use(cors());
app.use(express.json());

app.use("/auth", authRoutes);
app.use("/bookings", bookingRoutes);
app.use("/bookings", messageRoutes);
app.use("/forms", formRoutes);

app.get("/", (req, res) => {
  res.json({ message: "Backend running with MongoDB" });
});

module.exports = app;
