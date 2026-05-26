const express = require("express");

const router = express.Router();

const {

registerShop,
loginShop,
getAllShops,
approveShop

} = require("../controllers/shopController");

router.post(
"/register",
registerShop
);

router.post(
"/login",
loginShop
);

router.get(
"/",
getAllShops
);

router.put(
"/approve/:id",
approveShop
);

module.exports = router;