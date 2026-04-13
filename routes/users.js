const express = require('express');
const router = express.Router();

router.get('/', (req, res) => {
    res.redirect('/users/signup');
});

router.get('/signin', (req, res) => {
    res.render('users/signin');
});

router.get('/signup', (req, res) => {
    res.render('users/signup');
});

router.get('/:userid', (req, res) => {
    const userId = req.params.userid;
    res.render(`users/user`, { userId });
});

module.exports = router;
