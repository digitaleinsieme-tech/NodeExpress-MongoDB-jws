const express = require('express');
const router = express.Router();

const {requireAuth, requireAuthAdmin} = require('../../middleware/mdb/verifyAccessToken');

router.route('/admin')
.get([requireAuth, requireAuthAdmin], (req, res, next)=>{
    
    res.render('admin-user', {
        title: 'Admin area',
        sectionTitle: 'Admin restricted page',
        mainContent: 'just for admin',
        user: {
            username: req.user.name,
            role: req.user.role
        }
    })
})

module.exports = router;