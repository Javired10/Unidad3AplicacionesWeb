const express = require('express');
const router = express.Router();
const fs = require('fs');
const path = require('path');

const dataPath = path.join(__dirname, '..', 'data', 'products.json');

// Leer productos
function readProducts() {
  return JSON.parse(fs.readFileSync(dataPath, 'utf8'));
}

// Escribir productos
function writeProducts(products) {
  fs.writeFileSync(dataPath, JSON.stringify(products, null, 2));
}

// Validar producto
function validateProduct(body, isUpdate = false) {
  const errors = [];
  if (!isUpdate || body.name !== undefined) {
    if (!body.name || typeof body.name !== 'string' || body.name.trim() === '') {
      errors.push('El nombre es obligatorio');
    }
  }
  if (body.price !== undefined && (typeof body.price !== 'number' || body.price <= 0)) {
    errors.push('El precio debe ser un número mayor que 0');
  }
  if (body.stock !== undefined && (typeof body.stock !== 'number' || body.stock < 0 || !Number.isInteger(body.stock))) {
    errors.push('El stock debe ser un número entero >= 0');
  }
  if (body.imageUrl !== undefined) {
    try {
      new URL(body.imageUrl);
    } catch (_) {
      errors.push('La URL de imagen no es válida');
    }
  }
  if (body.categoryId !== undefined && (typeof body.categoryId !== 'number' || !Number.isInteger(body.categoryId))) {
    errors.push('El categoryId debe ser un número entero');
  }
  return errors;
}

// GET /api/products
router.get('/', (req, res, next) => {
  try {
    const products = readProducts();
    res.json(products);
  } catch (err) {
    next(err);
  }
});

// GET /api/products/:id
router.get('/:id', (req, res, next) => {
  try {
    const products = readProducts();
    const id = parseInt(req.params.id);
    const product = products.find(p => p.id === id);
    if (!product) {
      return res.status(404).json({ error: 'Producto no encontrado' });
    }
    res.json(product);
  } catch (err) {
    next(err);
  }
});

// POST /api/products
router.post('/', (req, res, next) => {
  try {
    const body = req.body;
    const errors = validateProduct(body);
    if (errors.length > 0) {
      return res.status(400).json({ errors });
    }
    const products = readProducts();
    const newId = products.length > 0 ? Math.max(...products.map(p => p.id)) + 1 : 1;
    const newProduct = {
      id: newId,
      name: body.name,
      description: body.description || '',
      price: body.price,
      imageUrl: body.imageUrl || '',
      categoryId: body.categoryId,
      stock: body.stock ?? 0,
    };
    products.push(newProduct);
    writeProducts(products);
    res.status(201).json(newProduct);
  } catch (err) {
    next(err);
  }
});

// PUT /api/products/:id
router.put('/:id', (req, res, next) => {
  try {
    const products = readProducts();
    const id = parseInt(req.params.id);
    const index = products.findIndex(p => p.id === id);
    if (index === -1) {
      return res.status(404).json({ error: 'Producto no encontrado' });
    }
    const body = req.body;
    const errors = validateProduct(body, true);
    if (errors.length > 0) {
      return res.status(400).json({ errors });
    }
    const updatedProduct = { ...products[index] };
    if (body.name !== undefined) updatedProduct.name = body.name;
    if (body.description !== undefined) updatedProduct.description = body.description;
    if (body.price !== undefined) updatedProduct.price = body.price;
    if (body.imageUrl !== undefined) updatedProduct.imageUrl = body.imageUrl;
    if (body.categoryId !== undefined) updatedProduct.categoryId = body.categoryId;
    if (body.stock !== undefined) updatedProduct.stock = body.stock;
    products[index] = updatedProduct;
    writeProducts(products);
    res.json(updatedProduct);
  } catch (err) {
    next(err);
  }
});

// DELETE /api/products/:id
router.delete('/:id', (req, res, next) => {
  try {
    const products = readProducts();
    const id = parseInt(req.params.id);
    const index = products.findIndex(p => p.id === id);
    if (index === -1) {
      return res.status(404).json({ error: 'Producto no encontrado' });
    }
    products.splice(index, 1);
    writeProducts(products);
    res.status(204).send();
  } catch (err) {
    next(err);
  }
});

module.exports = router;
