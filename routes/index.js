var express = require('express');
var router = express.Router();

/* GET home page. */
router.get('/', function(req, res, next) {
  listadoAlumnos =[
    {nombre: "Ana", edad: 20},
    {nombre: "Luis", edad: 21},
    {nombre: "Pedro", edad: 22},
    {nombre: "María", edad: 23}
  ]
  res.render('index', { title: 'Express', nombre: 'Clase de 2DAW', alumnos: listadoAlumnos });
});

module.exports = router;
