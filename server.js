require('dotenv').config();
const express = require('express');
const cors = require('cors');
const connectDB = require('./config/db');
const countryRoutes = require('./routes/countries');

const app = express();

// Conectar a MongoDB
connectDB();

// Middlewares
app.use(cors());
app.use(express.json());

// Rutas
app.use('/api/countries', countryRoutes);

// Ruta de prueba
app.get('/', (req, res) => {
    res.json({ message: 'API de Países funcionando correctamente' });
});

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
    console.log(`🚀 Servidor corriendo en http://localhost:${PORT}`);
});