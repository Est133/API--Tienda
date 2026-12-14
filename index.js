require('dotenv').config();
const express = require('express');
const cors = require('cors');
const swaggerUi = require('swagger-ui-express');
const swaggerDocument = require('./swagger');
const conectarDB = require('./connection_db');

const celularesRouter = require('./Routers/Celulares');
const notebooksRouter = require('./Routers/Notebooks');
const tabletsRouter = require('./Routers/Tablets');

const app = express();
const PORT = process.env.PORT || 3232;

//Aquí van los middlewares globales
app.use(cors());
app.use(express.json());

// Conexión a MongoDB Atlas
conectarDB();

// Documentación interactiva Swagger UI
app.use('/api-docs', swaggerUi.serve, swaggerUi.setup(swaggerDocument));

// Montaje de rutas
app.use('/api/celulares', celularesRouter);
app.use('/api/notebooks', notebooksRouter);
app.use('/api/tablets', tabletsRouter);

app.use((req, res) => {
    res.status(404).json({ error: 'Ruta no encontrada' });
});

app.listen(PORT, () => {
    console.log(`Servidor APP corriendo en puerto ${PORT}`);
    console.log(`Documentación Swagger disponible en http://localhost:${PORT}/api-docs`);
});






