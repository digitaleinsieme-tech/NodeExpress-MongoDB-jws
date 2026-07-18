const express = require("express");
const router = express.Router();

router.get("/logout", (req, res) => {
    
    res.clearCookie("accessToken", {
        httpOnly: true,
        sameSite: "strict",
        secure: false // true in produzione con https
    });
    
    console.log('user logged out');
    res.redirect("/");

});

module.exports = router;