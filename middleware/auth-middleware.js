const ErrorHelper = require('../helper/error-helper');

const handleAuthentication = (req, res, next) => {
    const isLogged = true;

    if (!isLogged) {
        return next(new ErrorHelper(401, 'User not authenticated'));
    }

    console.log('User logged in');
    next();
};

const handleAuthorization = (req, res, next) => {
    const role = req.body?.role?.toLowerCase() || 'admin';

    if (!role) {
        return next(new ErrorHelper(400, 'Role field is required'));
    }

    const allowedRoles = ['admin', 'moderator', 'guest'];

    if (!allowedRoles.includes(role)) {
        return next(new ErrorHelper(403, 'Role not accepted'));
    }

    next();
};

const isAdmin = (req, res, next) => {
    const role = req.body?.role?.toLowerCase() || 'admin';

    if (!role) {
        return next(new ErrorHelper(400, 'Parameter "role" is missing'));
    }

    if (role !== 'admin') {
        return next(new ErrorHelper(403, 'You are not authorized'));
    }

    console.log('Admin authorized');
    next();
};

module.exports = {
    handleAuthentication,
    handleAuthorization,
    isAdmin
};