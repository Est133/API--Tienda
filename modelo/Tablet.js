const mongoose = require('mongoose');

const tabletSchema = new mongoose.Schema({
    id_tablet: {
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
    pulgadas: {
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

module.exports = mongoose.model('Tablet', tabletSchema);