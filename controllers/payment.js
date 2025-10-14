const express = require("express");
const dotenv = require("dotenv");
const Razorpay = require("razorpay");
const crypto = require("crypto");
const Products = require("../models/ProductModels");
const User = require("../models/UserModels")
// const Stripe = require('stripe');
// const stripe = Stripe(process.env.STRIPE_SECRET_KEY);

dotenv.config();

const razorpay = new Razorpay({
  key_id: process.env.RAZ_KEY_ID,
  key_secret: process.env.RAZ_KEY_SECRET,
});

// console.log(process.env.RAZ_KEY_ID)


// CreateOrder: Create an order in Razorpay
exports.CreateOrder = async (req, res) => {

  try {
      
   const id = req?.body.id;
  const num = req?.body.num;
  console.log(id, num, "order")
  const productId =id;
  
  const product = await Products.findById({_id:productId})
 

    const totalPrice = product.productPrice * num
    // Razorpay order options
    const options = {
      amount: totalPrice * 100, 
      currency: "INR",
      notes: {
        "productname": product.productBrand,
        "productId": productId,
        "Brand": product.productBrand,
      },
      receipt: "receipt_" + Math.random().toString(36).substring(7), // Unique receipt ID
    };

    console.log(options)
  
    // Create the order in Razorpay
    const order = await razorpay.orders.create(options);
    console.log(order,"order");  // For debugging

    // Return the order response 
    res.status(200).json({ status: "200", message: order });

  } catch (error) {
    console.log(error);
    res.status(500).json({ status: "500",});
  }
};

exports.VarifyPayment=async(req,res)=>{

    try {
        const {razorpay_order_id ,razorpay_payment_id,razorpay_signature}=req.body;

        console.log(razorpay_order_id,razorpay_payment_id,razorpay_signature)

        if(!razorpay_order_id || !razorpay_payment_id||!razorpay_signature){
            return res.status(400).json({status:"400",message:"Missing payment data"})
        }

        const sign =razorpay_order_id +'|'+razorpay_payment_id;
        const expectedSign=crypto.createHmac("sh256".process.env.RAZ_KEY_SECRET).update(sign.toString()).digest("hex")
        
        if(razorpay_signature === expectedSign){
            res.status(200).json({status:"200",message:"payment verified succesfully"})
        }else{
            res.status(400).json({status:"400",message:"invalid payment signature"})
        }
        
    } catch (error) {
        res.status(400).json({status:"400",message:error.message})
    }
}


exports.CreateOrderAll = async (req, res) => {
  try {
    const user = req.user;
    console.log(user, "user");

    const cartData = await user.cart;
    if (!cartData || cartData.length === 0) {
      return res.status(400).json({ status: 400, message: "Cart is empty" });
    }

    let productIds = [];
    let totalPrice = 0;

    cartData.forEach((product) => {
      if (!product?.productId) return;

      productIds.push(product.productId);

      const quantity = product?.quantity || 1;
      const price = product?.productPrice || 0;

      const productTotal = quantity * price;
      totalPrice += productTotal;
    });

    const options = {
      amount: totalPrice * 100, // in paise
      currency: "INR",
      receipt: "receipt_" + Math.random().toString(36).substring(7),
      notes: {
        products: JSON.stringify(cartData.map(p => ({
          productId: p.productId,
          quantity: p.quantity || 1,
          price: p.productPrice || 0
        }))),
        Brand: "Sneaker",
      },
    };

    const order = await razorpay.orders.create(options);
    console.log(order, "order");

    res.status(200).json({ status: 200, message: order });
  } catch (error) {
    console.error(error);
    res.status(500).json({ status: 500, error: error.message });
  }
};




exports.GetOrderDetails=async(req,res,next)=>{
    try {
        razorpay.order.fetch(req.body.orderId).then(order=>{
            const notes =order;

            res.status(200).json(notes)
        })
    } catch (error) {
        next(error)
    }
}