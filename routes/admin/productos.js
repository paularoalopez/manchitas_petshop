var express = require('express');
var router = express.Router();
var productosModel = require('../../models/productosModel');
/* GET home page. */
router.get('/', async function (req, res, next) {

    var productos = await productosModel.getProductos();

    res.render('admin/productos', {
        layout: 'admin/layout',
        usuario: req.session.nombre,
        productos: productos
    });
});

var multer = require('multer');

var storage = multer.diskStorage({
  destination: function (req, file, cb) {
    cb(null, './public/images');
  },
  filename: function (req, file, cb) {
    cb(null, file.originalname);
  }
});

var upload = multer({ storage: storage });

//  MODIFICAR
router.post('/modificar', upload.single('imagen'), async (req, res) => {

    try {
        var img = req.body.img_original;
        if (req.file) {
            img = req.file.filename;
        }
        var obj = {
            titulo: req.body.titulo,
            descripcion: req.body.descripcion,
            precio: req.body.precio,
            destacado: req.body.destacado ? 1 : 0,
            img_id: img
        };
        await productosModel.modificarProductosById(obj, req.body.id);
        res.redirect('/admin/productos');

    } catch (error) {
        console.log(error);
        res.render('admin/modificar', {
            error: true,
            message: 'No se modificó el producto'
        });
    }
});

// AGREGAR
router.post('/agregar', upload.single('imagen'), async (req, res) => {
console.log("ENTRO A AGREGAR");
  try {

    var img_id = 'noimage.png';

if (req.file != null) {
  img_id = req.file.filename;
}

    var obj = {
      titulo: req.body.titulo,
      descripcion: req.body.descripcion,
      precio: req.body.precio,
      destacado: req.body.destacado ? 1 : 0,
      img_id: img_id
    };

    await productosModel.insertProductos(obj);
    res.redirect('/admin/productos');

  } catch (error) {
    console.log(error);
    res.send('Error al agregar producto');
  }
});


/*Muestre el formulario de agregar, no lo procesa, muestra el diseño*/
router.get('/agregar', (req, res, next) => {
    res.render('admin/agregar', { //agregar.hbs
        layout: 'admin/layout'
    }) //cierra render
})//cierra Get de eliminar

// MODIFICAR
router.get('/modificar/:id', async (req, res, next) => {

    var id = req.params.id;
    var producto = await productosModel.getProductosById(id);

    res.render('admin/modificar', {
        layout: 'admin/layout',
        producto
    });

});

// ELIMINAR
router.get('/eliminar/:id', async (req, res, next) => {

    try {
        var id = req.params.id;
        await productosModel.deleteProductosById(id);
        res.redirect('/admin/productos');
    } catch (error) {
        console.log(error);
        res.send('Error al eliminar');
    }

});

module.exports = router;