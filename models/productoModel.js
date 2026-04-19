// models/facturaModel.js
const db = require('../config/db');

const Factura = {
  /**
   * Crea una factura completa con múltiples productos en una sola transacción
   * @param {number} cliente_id 
   * @param {Array} detalles - [{ producto_id, cantidad, precio }, ...]
   */
  crearFacturaCompleta: async (cliente_id, detalles) => {
    const connection = await db.getConnection();

    try {
      await connection.beginTransaction();

      // 1. Crear la factura (vacía)
      const [facturaResult] = await connection.query(
        'INSERT INTO facturas (cliente_id) VALUES (?)',
        [cliente_id]
      );
      const factura_id = facturaResult.insertId;

      // 2. Agregar cada producto (el trigger verificará stock y descontará)
      for (const detalle of detalles) {
        const { producto_id, cantidad, precio } = detalle;

        // Validación mínima antes de insertar
        if (!producto_id || !cantidad || cantidad <= 0 || precio == null) {
          throw new Error('Datos de detalle inválidos');
        }

        await connection.query(
          `INSERT INTO detalle_factura 
           (factura_id, producto_id, cantidad, precio) 
           VALUES (?, ?, ?, ?)`,
          [factura_id, producto_id, cantidad, precio]
        );
      }

      await connection.commit();

      // Retornamos el ID de la factura creada
      return { id: factura_id };

    } catch (error) {
      await connection.rollback();
      throw error; // Se propaga al controlador
    } finally {
      connection.release();
    }
  },

  // Método auxiliar para obtener factura completa (opcional pero útil)
  getById: async (id) => {
    const [factura] = await db.query(
      `SELECT f.*, c.nombre AS cliente_nombre 
       FROM facturas f 
       JOIN clientes c ON f.cliente_id = c.id 
       WHERE f.id = ?`,
      [id]
    );

    if (!factura[0]) return null;

    const [detalles] = await db.query(
      `SELECT df.*, p.nombre AS producto_nombre, p.codigo 
       FROM detalle_factura df 
       JOIN productos p ON df.producto_id = p.id 
       WHERE df.factura_id = ?`,
      [id]
    );

    return {
      ...factura[0],
      detalles
    };
  }
};

module.exports = Factura;