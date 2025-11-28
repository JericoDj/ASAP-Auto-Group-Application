const {
  listServiceM8Forms,
  createServiceM8Form,
  getServiceM8Form
} = require("../services/servicem8.forms.service");

require("dotenv").config();

const API_KEY = process.env.SERVICEM8_API_KEY;

// GET /forms
exports.listForms = async (req, res) => {
  try {
    const forms = await listServiceM8Forms(API_KEY);
    res.json(forms);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// POST /forms
exports.createForm = async (req, res) => {
  try {
    const formData = req.body;
    const created = await createServiceM8Form(API_KEY, formData);
    res.json(created);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// GET /forms/:uuid
exports.getForm = async (req, res) => {
  try {
    const form = await getServiceM8Form(API_KEY, req.params.uuid);
    res.json(form);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};
