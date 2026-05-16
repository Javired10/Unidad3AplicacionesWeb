const fs = require('fs');
const path = require('path');

const categories = [
  { id: 1, name: 'Electrónica' },
  { id: 2, name: 'Ropa' },
  { id: 3, name: 'Hogar' },
  { id: 4, name: 'Deportes' },
];

const products = [
  { id: 1, name: 'Smartphone X', description: 'Teléfono inteligente de última generación', price: 799.99, imageUrl: 'https://picsum.photos/200?1', categoryId: 1, stock: 15 },
  { id: 2, name: 'Laptop Pro', description: 'Portátil para profesionales', price: 1299.99, imageUrl: 'https://picsum.photos/200?2', categoryId: 1, stock: 8 },
  { id: 3, name: 'Camiseta Casual', description: 'Camiseta de algodón', price: 19.99, imageUrl: 'https://picsum.photos/200?3', categoryId: 2, stock: 50 },
  { id: 4, name: 'Chaqueta de Invierno', description: 'Abrigo cálido', price: 89.99, imageUrl: 'https://picsum.photos/200?4', categoryId: 2, stock: 20 },
  { id: 5, name: 'Sartén Antiadherente', description: 'Sartén de 28cm', price: 29.99, imageUrl: 'https://picsum.photos/200?5', categoryId: 3, stock: 30 },
  { id: 6, name: 'Lámpara LED', description: 'Iluminación eficiente', price: 14.99, imageUrl: 'https://picsum.photos/200?6', categoryId: 3, stock: 40 },
  { id: 7, name: 'Balón de Fútbol', description: 'Balón profesional', price: 39.99, imageUrl: 'https://picsum.photos/200?7', categoryId: 4, stock: 25 },
  { id: 8, name: 'Raqueta de Tenis', description: 'Raqueta ligera', price: 59.99, imageUrl: 'https://picsum.photos/200?8', categoryId: 4, stock: 12 },
  { id: 9, name: 'Auriculares Bluetooth', description: 'Cancelación de ruido', price: 149.99, imageUrl: 'https://picsum.photos/200?9', categoryId: 1, stock: 18 },
  { id: 10, name: 'Camisa Formal', description: 'Camisa para oficina', price: 34.99, imageUrl: 'https://picsum.photos/200?10', categoryId: 2, stock: 35 },
];

fs.writeFileSync(path.join(__dirname, 'data', 'categories.json'), JSON.stringify(categories, null, 2));
fs.writeFileSync(path.join(__dirname, 'data', 'products.json'), JSON.stringify(products, null, 2));
console.log('Datos de semilla creados');
