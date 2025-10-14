const express=require('express')
const User= require("../models/UserModels")



exports.addAddress = async (req, res) => {
  try {
    const { email, FlatNo, AddressNo, city, state, pinCode } = req.body;

    // Check required fields
    if (!email || !FlatNo || !AddressNo || !city || !state || !pinCode) {
      return res.status(400).json({
        status: "error",
        message: "All fields are required",
      })
    }

    // Find user
    const user = await User.findOne({ email });
    if (!user) {
      return res.status(404).json({
        status: "error",
        message: "User not found",
      })
    }

    // Add address
    user.Address.push({ FlatNo, AddressNo, city, state, pinCode });
    await user.save();

    res.status(200).json({
      status: "OK",
      message: "Address added successfully",
      addressList: user.Address, // send back updated list
    });
  } catch (error) {
    console.error("Error adding address:", error.message);
    res.status(500).json({
      status: "error",
      message: "Something went wrong",
    })
  }
}























































































































































































































































