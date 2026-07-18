const express = require('express');
const router = express.Router();
const fs = require("fs/promises");
const path = require('path');

let file = path.join(__dirname, 
    '..', 
    'public', 
    'data', 
    'users', 
    'users.json');

router.route('/')
.get( require('../midleware/mdb/verifyAccessToken'), async (req, res) => {
    try {
        const data = await fs.readFile(file, "utf8");
        if (req.query.format === 'json') {
            return res.json(JSON.parse(data));
        };
        const allUsers = JSON.parse(data);        
        res.render('all-users', {
            title: "Get all users",
            sectionTitle: "See all registered users",
            mainContent: "List all users",
            allUsers: allUsers,
            user: {
            username: "Peppe",
            role: "admin"
        }
        })
    } catch (err) {
        console.error(err);
        res.status(500).json({ message: "Errore nella lettura del file" });
    }
});

module.exports = router;
