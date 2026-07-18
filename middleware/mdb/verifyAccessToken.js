const jwt = require("jsonwebtoken");

// Verifica se l'utente è autenticato (non blocca)
const checkAuth = (req, res, next) => {
    const token = req.cookies.accessToken;

    if (!token) {
        req.user = null;
        return next();
    }

    try {
        const decoded = jwt.verify(
            token,
            process.env.JWT_SECRET
        );
        req.user = decoded;

    } catch (err) {
        console.log("Invalid token");
        req.user = null;
    }
    next();
};

// guard routes
const requireAuth = (req, res, next) => {
    if (!req.user) {
        return res.redirect("/login");
    }
    
    next();
};

const requireAuthAdmin = (req, res, next) => {
    if (req.user.role !== 'admin') {
        console.log('user not admin!');
        return res.redirect("/my-page");
    }

    next();
};



module.exports = {
    checkAuth,
    requireAuth,
    requireAuthAdmin
};