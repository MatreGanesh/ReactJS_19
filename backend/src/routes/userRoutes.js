const express = require('express');
const verifyToken = require('../middlewares/authMiddleware')
const authorizeRole = require('../middlewares/roleMiddleware')
const router = express.Router();


// Only admin can access this router
router.get('/admin', verifyToken, authorizeRole("admin"), (req, res) => {
    res.json({ message: 'Welcome Admin' })
});


//Both admin and manager can access this router
router.get('/manager', verifyToken, authorizeRole("admin", "manager"), (req, res) => {
    res.json({ message: 'Welcome Manager' })
});

//All can access this router    
router.get('/user', verifyToken, authorizeRole("user", "admin", "manager"), (req, res) => {
    res.json({ message: 'Welcome User' })
});

module.exports = router;