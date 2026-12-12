const express = require('express');
const router = express.Router();
const Celular = require('../modelo/Celular');
// GET: Consultar todos los celulares
router.get('/', async (req, res) => {
    try {
        const celulares = await Celular.find();
        res.status(200).json(celulares);
    } catch (error) {
        res.status(500).json({ mensaje: 'Error al obtener celulares', error });
    }
});

// GET por ID: Consultar un celular específico por su id
router.get('/:id', async (req, res) => {
    try {
        const celular = await Celular.findOne({ id_celular: Number(req.params.id) });
        if (!celular) {
            return res.status(404).json({ mensaje: 'Celular no encontrado' });
        }
        res.status(200).json(celular);
    } catch (error) {
        res.status(400).json({ mensaje: 'Error al buscar el celular', error: error.message });
    }
});

// POST: Cargar un nuevo celular
router.post('/', async (req, res) => {
    try {
        const nuevoCelular = new Celular(req.body);
        const guardado = await nuevoCelular.save();
        res.status(201).json(guardado);
    } catch (error) {
        res.status(400).json({ mensaje: 'Error al guardar el celular', error });
    }
});

// PUT: Actualizar un celular existente
router.put('/:id', async (req, res) => {
    try {
        const actualizado = await Celular.findOneAndUpdate(
            { id_celular: Number(req.params.id) },
            req.body,
            { new: true, runValidators: true }
        );
        if (!actualizado) {
            return res.status(404).json({ mensaje: 'Celular no encontrado' });
        }
        res.status(200).json(actualizado);
    } catch (error) {
        res.status(400).json({ mensaje: 'Error al actualizar el celular', error: error.message });
    }
});

// DELETE: Eliminar un celular existente
router.delete('/:id', async (req, res) => {
    try {
        const eliminado = await Celular.findOneAndDelete({
            id_celular: Number(req.params.id)
        });
        if (!eliminado) {
            return res.status(404).json({ mensaje: 'Celular no encontrado' });
        }
        res.status(200).json({ mensaje: 'Celular eliminado correctamente', celular: eliminado });
    } catch (error) {
        res.status(400).json({ mensaje: 'Error al eliminar el celular', error: error.message });
    }
});

module.exports = router;