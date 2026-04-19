// models/producto.js
const db = require('../config/db');

const Producto = {
  // Listar todos los productos
  getAll: async () => {
    const [rows] = await db.query(
      'SELECT id, codigo, nombre, precio, stock FROM productos ORDER BY id DESC'
    );
    return rows;
  },

  // Obtener un producto por ID
  getById: async (id) => {
    const [rows] = await db.query(
      'SELECT id, codigo, nombre, precio, stock FROM productos WHERE id = ?',
      [id]
    );
    return rows[0];
  },

  // Crear nuevo producto
  create: async (productoData) => {
    const { codigo, nombre, precio, stock = 0 } = productoData;

    const [result] = await db.query(
      'INSERT INTO productos (codigo, nombre, precio, stock) VALUES (?, ?, ?, ?)',
      [codigo, nombre, precio, stock]
    );

    return {
      id: result.insertId,
      codigo,
      nombre,
      precio,
      stock
    };
  },

  // Actualizar producto
  update: async (id, productoData) => {
    const { codigo, nombre, precio, stock } = productoData;

    await db.query(
      'UPDATE productos SET codigo = ?, nombre = ?, precio = ?, stock = ? WHERE id = ?',
      [codigo, nombre, precio, stock, id]
    );

    return { id, codigo, nombre, precio, stock };
  },

  // Eliminar producto
  delete: async (id) => {
    await db.query('DELETE FROM productos WHERE id = ?', [id]);
  }
};

module.exports = Producto;