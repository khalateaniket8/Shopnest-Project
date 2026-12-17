const express = require("express");
const userModel = require("../model/userModel");
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");
const sendEmail = require("../utils/sendEmail");

const generateToken = ({id}) => {
    return jwt.sign({id}, process.env.JWT_SECRET, {expiresIn: "30d"});
}

const registerUser = async(req, res) => {
    // user register sathi
    const {name, email, password} = req.body;

    // email baghaycha verify 
    const IsEmailAlreadyExists = await userModel.findOne({email});
    if(IsEmailAlreadyExists){
        return res.status(400).json({
            message: "Email Already Exists"
        });
    };

    //password verify 
    const salt = await bcrypt.genSalt(10);
    const HashedPassword = await bcrypt.hash(password, salt);

    //user create, otp and email 
    const user = await userModel.create({name, email, password: HashedPassword});

    const otp = Math.floor(100000 + Math.random()* 900000).toString();

    const message = ` Welcome to Shopnest, ${name}! Your OTP for Registration is ${otp}`;

    await sendEmail(email, "Welcome to the ShopNest, your OTP for Registration", message);

    res.status(201).json({
        _id: user._id,
        name: user.name,
        email: user.email,
        role: user.role,
        token: generateToken({id: user._id})

    });
};

const loginUser = async(req, res) => {
    const{email, password} = req.body;
    try{
    //email find karat user 
    const user = await userModel.findOne({email});

    //email logged asel user tr 
    if(user && (await bcrypt.compare(password, user.password))){
        res.json({
            _id: user._id,
            name: user.name,
            email: user.email,
            token: generateToken({id: user._id})
        })
    } else {
        console.log('login error');
    }
}
catch(error){
    res.status(500).json({
        message :"server error"
    })
};
};

const getUsers = async(req, res) => {
      try{
        const users = await userModel.find({}).select('-password');
        res.json(users);
      } catch(error){
        res.status(500).json({
            message: "server error"
        })
      };
};

module.exports = {registerUser, loginUser, getUsers};
