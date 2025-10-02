const mongoose = require('mongoose');
const path = require('path');

const MONGODB_URI = process.env.MONGODB_URI || 'mongodb://127.0.0.1:27017/autos';

async function run() {
  await mongoose.connect(MONGODB_URI, { useNewUrlParser: true, useUnifiedTopology: true });
  console.log('Conectado a MongoDB:', MONGODB_URI);

  let Marca;
  try {
    Marca = require(path.join(__dirname, 'models', 'auto.js'));
  } catch (err) {
    console.warn('No se pudo cargar models/auto.js, definiendo esquema localmente.');
    const autoSchema = new mongoose.Schema({
      marca: { type: String, required: true },
      modelo: { type: String, required: true },
      año: { type: Number, required: true },
      color: String,
      precio: Number
    }, { collection: 'marcas', timestamps: true });
    Marca = mongoose.model('Marca', autoSchema);
  }

  const datos = require(path.join(__dirname, 'marcas.json'));

  try {
    await Marca.deleteMany({});
    const inserted = await Marca.insertMany(datos);
    console.log(`Insertados ${inserted.length} documentos en autos.marcas`);
  } catch (err) {
    console.error('Error al insertar datos:', err);
  } finally {
    await mongoose.disconnect();
  }
}

run().catch(err => {
  console.error(err);
  process.exit(1);
});
