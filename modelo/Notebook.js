const mongoose = require('mongoose');

const notebookSchema = new mongoose.Schema({
    id_notebook: {
        type: Number,
        required: true,
        unique: true
    },
    marca: {
        type: String,
        required: true
    },
    modelo: {
        type: String,
        required: true
    },
    procesador: {
        type: String,
        required: true
    },
    ram: {
        type: String,
        required: true
    },
    almacenamiento: {
        type: String,
        required: true
    },
    precio: {
        type: Number,
        required: true
    }
});

module.exports = mongoose.model('Notebook', notebookSchema);