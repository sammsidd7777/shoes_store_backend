const express = require('express')
const { protect } = require('../controllers/userCantroller')
const { AddtoWish, AllwishItem } = require('../controllers/wishControlles')
const router = express.Router();

const stripe = require("stripe")(process.env.STRIPE_SECRET_KEY)

// router.use(protect)

router.get('/add/:productId', AddtoWish)
// router.get('/add/',(req,res)=>{
//     res.send("hyeee")
// })


router.post("/create-checkout-session", async (req, res) => {
  const item = req.body;
  console.log(item, "item");

  try {
    const session = await stripe.checkout.sessions.create({
      payment_method_types: ["card"],
      line_items: [
        {
          price_data: {
            currency: "usd",
            product_data: {
              name: item.productName,
              images: [item.productImg[1]], // Ensure this exists
            },
            unit_amount: item.productPrice * 100, // Stripe expects cents
          },
          quantity: 1,
        },
      ],
      mode: "payment",
      success_url: "http://localhost:3000/success",
      cancel_url: "http://localhost:3000/cancel",
    });

    res.json({ id: session.id });
  } catch (error) {
    console.error("Stripe session creation failed:", error);
    res.status(500).json({ error: "Internal Server Error" });
  }
});



router.get("/all", AllwishItem)

module.exports = router;