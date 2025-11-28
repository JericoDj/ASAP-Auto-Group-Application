const express = require("express");
const router = express.Router();
const MessagesController = require("../controllers/messages.controller");

router.get("/:id/messages", MessagesController.getMessages);
router.post("/:id/messages", MessagesController.sendMessage);

module.exports = router;
