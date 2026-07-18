const express = require("express");
const router = express.Router();
const User = require("../../models/User");
const {checkAuth, requireAuth} = require('../../middleware/mdb/verifyAccessToken');

router.route("/all-users")
    .get([checkAuth, requireAuth], async (req, res) => {
        try {
            const users = await User.find();

            res.render('all-users', {
            title: "Get all users",
            sectionTitle: "See all registered users",
            mainContent: "List all users",
            allUsers: users,
            user: {
            name: req.user.name,
            role: req.user.role
          }
        });
          
        } catch (err) {
            console.log(err);
            res.status(500).json({
                message: err.message
            });
        }
    })
    .post(requireAuth, async (req, res) => {
        try {
            const user = await User.create(req.body);
            res.status(201).json(user);
        } catch (err) {
            console.log(err);
            res.status(500).json({
                message: err.message
            });
        }
    });

module.exports = router;