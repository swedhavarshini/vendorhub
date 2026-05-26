const mongoose = require("mongoose");

const shopSchema = new mongoose.Schema({

  shopName: {
    type: String,
    required: true
  },

  owner: {
    type: String
  }

});

module.exports = mongoose.model("Shop", shopSchema);