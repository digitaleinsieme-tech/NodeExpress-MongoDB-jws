const express = require('express');
const router = express.Router();
const {checkAuth, requireAuth} = require('../../middleware/mdb/verifyAccessToken');

router.route('/my-page')
.get([checkAuth, requireAuth], (req,res)=>{
     res.render('user-auth', {
          title: "User auth",
          sectionTitle: "Restricted page",
          content: 'user authenticated page',
          user: {
            name: req.user.name,
            role: req.user.role
          }
     });
});

module.exports = router;
