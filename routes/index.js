var express = require('express');
var router = express.Router();
var nodemailer = require("nodemailer");
var productosModel = require('../models/productosModel');

/* GET home page. */
router.get('/', async function (req, res, next) {

  var productos = await productosModel.getProductos();

  productos = productos.filter(producto => producto.destacado == 1);

  var productosCarrusel = [];

  for (let i = 0; i < productos.length; i += 3) {
    productosCarrusel.push(productos.slice(i, i + 3));
  }

  res.render('index', {
    productosCarrusel,
    message: 'Mensaje enviado correctamente'
  });

});

/*procesador de formulario*/
router.post('/', async (req, res, next) => {

  var nombre = req.body.nombre;
  var apellido = req.body.apellido;
  var email = req.body.email;
  var telefono = req.body.tel;
  var mensaje = req.body.mensaje;

  console.log(req.body)

  var obj = {
    to: 'paula.roa.digital@gmail.com',
    subject: 'CONTACTO WEB',
    html: nombre + " " + apellido + " se contacto a través de la web y quiere más información a este correo : " + email + ".<br> Además, hizo este comentario : " + mensaje + ".<br> Su tel es: " + telefono
  }

  var transporter = nodemailer.createTransport({
    host: process.env.SMTP_HOST,
    port: process.env.SMTP_PORT,
    auth: {
      user: process.env.SMTP_USER,
      pass: process.env.SMTP_PASS
    }
  });

  await transporter.sendMail(obj);

  var productos = await productosModel.getProductos();
  // FILTRAR PRIMERO
  productos = productos.filter(producto => producto.destacado == 1);
  // DESPUÉS ARMAR CARRUSEL
  var productosCarrusel = [];
  for (let i = 0; i < productos.length; i += 3) {
    productosCarrusel.push(productos.slice(i, i + 3));
  }

  res.render('index', {
    productosCarrusel,
    message: 'Mensaje enviado correctamente'
  });

});

module.exports = router;
