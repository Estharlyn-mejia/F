// controllers/facturaController.js
const productoModel = require('../models/productoModel');

const facturaController = {
  // Crear factura completa con múltiples productos
  crearCompleta: async (req, res, next) => {
    try {
      const { cliente_id, productos } = req.body; // productos = array de detalles

      // Validaciones de entrada
      if (!cliente_id) {
        return res.status(400).json({ mensaje: 'El campo cliente_id es obligatorio' });
      }

      if (!Array.isArray(productos) || productos.length === 0) {
        return res.status(400).json({ mensaje: 'Debe enviar al menos un producto en el array "productos"' });
      }

      // Llamada al modelo con transacción
      const { id: factura_id } = await Factura.crearFacturaCompleta(cliente_id, productos);

      // Obtener la factura completa (con total ya calculado por trigger)
      const facturaCompleta = await Factura.getById(factura_id);

      res.status(201).json({
        mensaje: 'Factura creada exitosamente',
        factura: facturaCompleta
      });

    } catch (error) {
      // Error específico del trigger de stock insuficiente
      if (error.code === 'ER_SIGNAL_EXCEPTION' || error.sqlState === '45000') {
        return res.status(400).json({ 
          mensaje: 'Stock insuficiente para uno o más productos',
          detalle: error.message
        });
      }

      // Otros errores (ej: cliente no existe, FK violation)
      if (error.code === 'ER_NO_REFERENCED_ROW_2') {
        return res.status(404).json({ mensaje: 'Cliente no encontrado' });
      }

      next(error); // Error genérico → middleware de errores
    }
  },

  // (Opcional) Obtener una factura por ID
  getById: async (req, res, next) => {
    try {
      const factura = await Factura.getById(req.params.id);
      if (!factura) return res.status(404).json({ mensaje: 'Factura no encontrada' });
      res.json(factura);
    } catch (error) {
      next(error);
    }
  }
};

module.exports = facturaController;