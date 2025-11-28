const express = require("express");
const router = express.Router();
const FormsController = require("../controllers/forms.controller");

// List all forms
router.get("/", FormsController.listForms);

// Create a new form
router.post("/", FormsController.createForm);

// Retrieve a specific form
router.get("/:uuid", FormsController.getForm);

module.exports = router;