const express = require('express');
const cors = require('cors');
const productRoutes = require('./routes/products');
const categoryRoutes = require('./routes/categories');
const errorHandler = require('./middleware/errorHandler');

const app = express();
const PORT = process.env.PORT || 3000;

app.use(cors());
app.use(express.json());

app.get('/', (req, res) => {
  res.json({
    message: 'Bienvenido a la API de MercApp',
    endpoints: {
      products: '/api/products',
      categories: '/api/categories'
    }
  });
});

app.use('/api/products', productRoutes);
app.use('/api/categories', categoryRoutes);

// Ruta no encontrada para cualquier otra petición
app.use((req, res) => {
  res.status(404).json({ error: 'Ruta no encontrada' });
});

app.use(errorHandler);

app.listen(PORT, () => {
  console.log(`Servidor corriendo en http://localhost:${PORT}`);
});
