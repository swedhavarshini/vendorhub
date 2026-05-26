const Shop = require("../models/Shop");


/* REGISTER SHOP */
const registerShop = async(req,res)=>{

try{

const shop = new Shop(req.body);

await shop.save();

res.status(201).json(shop);

}catch(err){

res.status(500).json({
message:err.message
});

}

};

/* LOGIN SHOP */
const loginShop = async(req,res)=>{

try{

const {email,password}=req.body;

const shop = await Shop.findOne({email});

if(!shop){

return res.status(401).json({
message:"Invalid credentials"
});

}

if(shop.status!=="Active"){

return res.status(401).json({
message:"Waiting for admin approval"
});

}

res.json(shop);

}catch(err){

res.status(500).json({
message:err.message
});

}

};

/* GET ALL SHOPS */
const getAllShops = async(req,res)=>{

try{

const shops = await Shop.find();

res.json(shops);

}catch(err){

res.status(500).json({
message:err.message
});

}

};

/* APPROVE SHOP */
const approveShop = async(req,res)=>{

try{

const shop =
await Shop.findByIdAndUpdate(
req.params.id,
{status:"Active"},
{new:true}
);

res.json(shop);

}catch(err){

res.status(500).json({
message:err.message
});

}

};

module.exports = {
registerShop,
loginShop,
getAllShops,
approveShop
};