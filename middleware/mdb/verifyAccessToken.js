const jwt = require("jsonwebtoken");

const verifyJWT = (req, res, next) => {

    const token = req.cookies.accessToken;

    if (!token) {
        console.log('refresh token not found on', req.url);
        req.user = null;
    }

    try {
        const decoded = jwt.verify(
            token,
            process.env.JWT_SECRET
        );
        //save into req.user all info from jwt sign
        req.user = decoded;
        next();
    } catch(err) {
        return res.redirect("/");
    }
    
};

module.exports = verifyJWT;