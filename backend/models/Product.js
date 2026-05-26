const mongoose = require("mongoose");

const productSchema = new mongoose.Schema({

  name:{
    type:String,
    required:true
  },

  price:{
    type:Number,
    required:true
  },

  category:{
    type:String
  },

  shopId:{
    type:mongoose.Schema.Types.ObjectId,
    ref:"Shop"
  },

  shopName:{
    type:String
  }

});

module.exports = mongoose.model("Product",productSchema);