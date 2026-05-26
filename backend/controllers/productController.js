const Product = require("../models/Product");

const getProducts = async (req,res)=>{

  const products = await Product.find();
  res.json(products);

};

const getProductById = async (req,res)=>{

  const product = await Product.findById(req.params.id);
  res.json(product);

};



const createProduct = async (req,res)=>{

try{

const {name,price,category,shopId,shopName} = req.body;

const product = await Product.create({

name,
price,
category,
shopId,
shopName

});

res.status(201).json(product);

}catch(err){

res.status(500).json({
message:err.message
});

}

};

const updateProduct = async(req,res)=>{

  const product =
  await Product.findByIdAndUpdate(
    req.params.id,
    req.body,
    { new:true }
  );

  res.json(product);

};

const deleteProduct = async(req,res)=>{

  await Product.findByIdAndDelete(req.params.id);

  res.json({
    message:"Product deleted"
  });

};

module.exports = {
  getProducts,
  getProductById,
  createProduct,
  updateProduct,
  deleteProduct
};