const express = require('express');
const mongoose = require('mongoose');
const autoRoutes = require('./routes/autoRoutes');

const app = express();
app.use(express.json());

mongoose.connect('mongodb://localhost:27017/autos', {
  useNewUrlParser: true,
  useUnifiedTopology: true
}).then(() => {
  console.log('Conectado a MongoDB');
}).catch(err => {
  console.error('Error de conexión:', err);
});

// Montamos las rutas en /marcas para gestionar la colección `marcas` en la DB `autos`
app.use('/marcas', autoRoutes);

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`Servidor escuchando en el puerto ${PORT}`);
});