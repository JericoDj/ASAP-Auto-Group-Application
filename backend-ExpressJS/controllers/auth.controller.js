const User = require("../models/user.model");

exports.login = async (req, res) => {
  const { email, phone } = req.body;

  if (!email || !phone) {
    return res.status(400).json({ error: "email and phone required" });
  }

  // find or create user
  let user = await User.findOne({ email, phone });

  if (!user) {
    user = await User.create({
      email,
      phone,
      name: email.split("@")[0]
    });
  }

  // Generate a simple token (not secure)
  const token = Buffer.from(`${email}|${phone}|${Date.now()}`).toString("base64");

  return res.json({ token, user });
};
