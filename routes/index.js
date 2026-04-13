var express = require('express');
var router = express.Router();

/* GET home page. */
router.get('/', function(req, res, next) {
  var animals = [
    {
      name: 'Jaré',
      description: "Jacaré"
    },
    {
      name: 'Pituca',
      description: "Boto"
    },
    {
      name: 'Gigi',
      description: "Jabuti"
    },
    {
      name: 'Capi',
      description: "Capivara"
    }
  ]
  res.render('index', { animals: animals });
});

module.exports = router;
