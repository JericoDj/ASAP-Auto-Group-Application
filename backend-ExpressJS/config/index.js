require("dotenv").config();
module.exports = {
  PORT: process.env.PORT || 4000,
  DATA_DIR: "data"
};