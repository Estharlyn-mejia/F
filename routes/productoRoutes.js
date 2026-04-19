// routes/productoRoutes.js
const express = require('express');
const router = express.Router();
const productoController = require('../controllers/productoController');

// CRUD de Productos
router.get('/', productoController.getAll);           // Listar todos
router.get('/:id', productoController.getById);       // Obtener uno
router.post('/', productoController.create);          // Crear
router.put('/:id', productoController.update);        // Actualizar
router.delete('/:id', productoController.delete);     // Eliminar

module.exports = router;