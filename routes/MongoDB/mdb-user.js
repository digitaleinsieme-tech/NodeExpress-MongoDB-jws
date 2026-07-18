const express = require('express');
const router = express.Router();


router.route('/my-page')
.get(require('../../middleware/mdb/verifyAccessToken'), (req,res)=>{
     res.render('user-auth', {
          title: "User auth",
          sectionTitle: "Restricted page",
          content: 'user authenticated page',
          user: req.user ? {
            name: req.user.name,
            role: req.user.role
        } : null
     });
});

module.exports = router;
