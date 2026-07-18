const express = require("express");
const router = express.Router();

const bcrypt = require("bcrypt");
const User = require("../../models/User");


router.post("/register", async (req,res)=>{

    try {
        const hashedPassword = await bcrypt.hash(
            req.body.password,
            10
        );

        const user = await User.create({
            name: req.body.name,
            lname: req.body.lname,
            age: req.body.age,
            job: req.body.job,
            email: req.body.email,
            password: hashedPassword,
            role: req.body.role
        });
        res.status(201).json(user);
    } catch(err){
        res.status(500).json({
            message: err.message
        });
    }
});


module.exports = router;