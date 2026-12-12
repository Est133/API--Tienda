const mongoose = require('mongoose');

const celularSchema = new mongoose.Schema({
    id_celular: { type: Number, required: true, unique: true },
    marca: { type: String, required: true },
    modelo: { type: String, required: true },
    almacenamiento: { type: String, required: true },
    precio: { type: Number, required: true }
});

module.exports = mongoose.model('Celular', celularSchema);