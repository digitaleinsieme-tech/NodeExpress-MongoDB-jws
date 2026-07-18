const express = require("express");
const router = express.Router();
const bcrypt = require("bcrypt");
const jwt = require("jsonwebtoken");
const User = require("../../models/User");

router.post("/login", async (req,res)=>{

    const {email,password} = req.body;

    //mongoose method
    try {      
        const user = await User.findOne({
            email: email
        });

        if(!user){
            return res.status(401).json({
                message:"Email not found"
            });
        }     

        const match = await bcrypt.compare(
            password,
            user.password
        );

        if(!match){
            return res.status(401).json({
                message:"Password does not match"
            });
        }

        // token
        const accessToken = jwt.sign(
            {
                id:user._id,
                name: user.name,
                role:user.role
            },            
            process.env.JWT_SECRET,
            {
                expiresIn:"1h"
            }
        );

        const refreshToken = jwt.sign(
            {id: user._id },
            process.env.REFRESH_TOKEN_SECRET, {
                expiresIn: '7d'
            }
        );

        // save token into db
        user.refreshToken = refreshToken;
        await user.save();

        //save access token into cookies------
        res.cookie("accessToken", accessToken, {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "strict",
    maxAge: 60 * 60 * 1000
});
        //httpOnly -> no access from client ex: document.cookie
        res.cookie("refreshToken", refreshToken, {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "strict",
    maxAge: 7 * 24 * 60 * 60 * 1000
});
//save access token into cookies------


        if (req.query.format === 'json') {
        return res.json({
            message: "Login ok",
            accessToken: accessToken
        });
    }
        return res.redirect('/mdb/my-page');        

    } catch(err){
        res.status(500).json({
            message:err.message
        });

    }
});

module.exports = router;