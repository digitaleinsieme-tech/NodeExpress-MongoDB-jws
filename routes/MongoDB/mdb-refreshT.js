const express = require('express');
const jwt = require("jsonwebtoken");
const router = express.Router();


router.post('/refresh-token', async (req,res)=> {
    const refreshToken = req.cookies.refreshToken;

    if (!refreshToken)
    return res.sendStatus(401);

try {
    const decoded = jwt.verify(
        refreshToken,
        process.env.REFRESH_TOKEN_SECRET
    );

    const accessToken = jwt.sign(
        {
            id: decoded.id,
            role: decoded.role
        },
        process.env.JWT_SECRET,
        {
            expiresIn: "1h"
        }
    );

    res.json({ accessToken });

} catch {

    res.sendStatus(403);

}

})

module.exports = router;
