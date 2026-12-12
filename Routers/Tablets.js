const express = require('express');
const router = express.Router();
const Tablet = require('../modelo/Tablet');

// 1. Obtener todas las tablets
router.get('/', async (req, res) => {
    try {
        const tablets = await Tablet.find();
        res.status(200).json(tablets);
    } catch (error) {
        res.status(500).json({ mensaje: 'Error al obtener las tablets', error: error.message });
    }
});

// 2. Obtener una tablet por su id_tablet numérico
router.get('/:id', async (req, res) => {
    try {
        const tablet = await Tablet.findOne({ id_tablet: Number(req.params.id) });
        if (!tablet) {
            return res.status(404).json({ mensaje: 'Tablet no encontrada' });
        }
        res.status(200).json(tablet);
    } catch (error) {
        res.status(400).json({ mensaje: 'Error al buscar la tablet', error: error.message });
    }
});

// 3. Crear una nueva tablet
router.post('/', async (req, res) => {
    try {
        const nuevaTablet = new Tablet(req.body);
        const tabletGuardada = await nuevaTablet.save();
        res.status(201).json(tabletGuardada);
    } catch (error) {
        res.status(400).json({ mensaje: 'Error al registrar la tablet', error: error.message });
    }
});

// 4. Actualizar una tablet por su id_tablet numérico
router.put('/:id', async (req, res) => {
    try {
        const actualizada = await Tablet.findOneAndUpdate(
            { id_tablet: Number(req.params.id) },
            req.body,
            { new: true, runValidators: true }
        );
        if (!actualizada) {
            return res.status(404).json({ mensaje: 'Tablet no encontrada' });
        }
        res.status(200).json(actualizada);
    } catch (error) {
        res.status(400).json({ mensaje: 'Error al actualizar la tablet', error: error.message });
    }
});

// 5. Eliminar una tablet por su id_tablet numérico
router.delete('/:id', async (req, res) => {
    try {
        const eliminada = await Tablet.findOneAndDelete({
            id_tablet: Number(req.params.id)
        });
        if (!eliminada) {
            return res.status(404).json({ mensaje: 'Tablet no encontrada' });
        }
        res.status(200).json({ mensaje: 'Tablet eliminada correctamente', tablet: eliminada });
    } catch (error) {
        res.status(400).json({ mensaje: 'Error al eliminar la tablet', error: error.message });
    }
});

module.exports = router;