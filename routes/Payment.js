const express = require("express");
const { CreateOrder, VarifyPayment, CreateOrderAll  } = require("../controllers/payment");
const { protect } = require("../controllers/userCantroller");

const router = express.Router()
 
router.use(protect)
router.post("/CreateOrder", CreateOrder)
router.post("/VerifiyPayment",VarifyPayment)
router.post("/all",CreateOrderAll)




// router.get("/OrderDetail",GetOrderDetails)
// router.get("/create-checkout-sessionggggggg", CreateOrderAll)


module.exports = router;