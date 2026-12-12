const express = require('express');
const router = express.Router();
const Notebook = require('../modelo/Notebook');

// 1. Obtener todas las notebooks
router.get('/', async (req, res) => {
    try {
        const notebooks = await Notebook.find();
        res.status(200).json(notebooks);
    } catch (error) {
        res.status(500).json({ mensaje: 'Error al obtener las notebooks', error: error.message });
    }
});

// 2. Obtener una notebook por su id_notebook numérico
router.get('/:id', async (req, res) => {
    try {
        const notebook = await Notebook.findOne({ id_notebook: Number(req.params.id) });
        if (!notebook) {
            return res.status(404).json({ mensaje: 'Notebook no encontrada' });
        }
        res.status(200).json(notebook);
    } catch (error) {
        res.status(400).json({ mensaje: 'Error al buscar la notebook', error: error.message });
    }
});

// 3. Crear una nueva notebook
router.post('/', async (req, res) => {
    try {
        const nuevaNotebook = new Notebook(req.body);
        const notebookGuardada = await nuevaNotebook.save();
        res.status(201).json(notebookGuardada);
    } catch (error) {
        res.status(400).json({ mensaje: 'Error al registrar la notebook', error: error.message });
    }
});

// 4. Actualizar una notebook por su id_notebook numérico
router.put('/:id', async (req, res) => {
    try {
        const actualizada = await Notebook.findOneAndUpdate(
            { id_notebook: Number(req.params.id) },
            req.body,
            { new: true, runValidators: true }
        );
        if (!actualizada) {
            return res.status(404).json({ mensaje: 'Notebook no encontrada' });
        }
        res.status(200).json(actualizada);
    } catch (error) {
        res.status(400).json({ mensaje: 'Error al actualizar la notebook', error: error.message });
    }
});

// 5. Eliminar una notebook por su id_notebook numérico
router.delete('/:id', async (req, res) => {
    try {
        const eliminada = await Notebook.findOneAndDelete({
            id_notebook: Number(req.params.id)
        });
        if (!eliminada) {
            return res.status(404).json({ mensaje: 'Notebook no encontrada' });
        }
        res.status(200).json({ mensaje: 'Notebook eliminada correctamente', notebook: eliminada });
    } catch (error) {
        res.status(400).json({ mensaje: 'Error al eliminar la notebook', error: error.message });
    }
});

module.exports = router;