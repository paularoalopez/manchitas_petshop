var pool = require('./bd');
var cloudinary = require('cloudinary').v2;

cloudinary.config(process.env.CLOUDINARY_URL);

async function getProductos() {

    var query = 'select * from productos';
    var rows = await pool.query(query);

    rows = rows.map(producto => {

        if (producto.img_id) {

            if (producto.img_id.includes('machitas_petshop')) {

                // imagen de cloudinary
                producto.imagen = cloudinary.url(producto.img_id, {
                    width: 300,
                    height: 300,
                    crop: 'fill'
                });

            } else {

                // imagen local
                producto.imagen = '/images/' + producto.img_id;

            }

        } else {

            producto.imagen = '/images/noimage.png';

        }

        return producto;
    });

    return rows;
}

async function deleteProductosById(id) {
    var query = 'delete from productos where id = ?';
    var rows = await pool.query(query, [id]);
    return rows;
}

async function insertProductos(obj) {
    try {
        var query = "insert into productos set ?";
        var rows = await pool.query(query, [obj])
        return rows;
    } catch (error) {
        console.log(error);
        throw error;
    } //cierro catch
} //cierro insert

//traigo los datos para modificar un sola producto
async function getProductosById(id) {
    var query = "select * from productos where id=?" ;
    var rows = await pool.query(query, [id]);
    return rows[0];
}

async function modificarProductosById(obj, id) {
    try {
        var query = "update productos set ? where id=? ";
        var rows = await pool.query(query, [obj, id]);
        return rows;
    } catch (error) {
        throw error;
    }
    
}

module.exports = { getProductos, deleteProductosById, insertProductos, getProductosById, modificarProductosById }