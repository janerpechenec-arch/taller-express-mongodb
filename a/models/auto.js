const mongoose = require('mongoose');

// El esquema usa explícitamente la colección `marcas` en la base de datos.
const autoSchema = new mongoose.Schema({
  marca: { type: String, required: true },
  modelo: { type: String, required: true },
  año: { type: Number, required: true },
  color: { type: String },
  precio: { type: Number }
}, { collection: 'marcas' });

// Exportamos el modelo con nombre 'Marca' (usa la colección definida arriba)
module.exports = mongoose.model('Marca', autoSchema);