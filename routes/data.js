var express = require('express');
var router = express.Router();

router.get('/', (req, res) => {
    res.render('data');
});

router.post('/', function(req, res) {
  res.render('data');
});

module.exports = router;
