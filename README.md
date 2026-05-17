# MercApp - Catálogo de Productos

**Estudiante:** Javier Marca  
**Universidad Politécnica Salesiana**  
**Aplicaciones Web - Unidad 3**

## Descripción
Aplicación web de una sola página (SPA) con Vue 3 (Composition API) que consume una API REST propia. Permite listar, buscar, filtrar por categoría, ver detalle, crear/editar/eliminar productos y gestionar un carrito de compras persistente.

## Tecnologías
- Backend: Node.js, Express, CORS
- Frontend: Vue 3, Vite, Vue Router, Composition API, localStorage
- Persistencia: archivo JSON

## Instrucciones de uso

### 1. Clonar el repositorio
```bash
git clone https://github.com/tu-usuario/mercapp.git
cd mercapp
```

### 2. Backend
```bash
cd mercapp-backend
npm install
node seed.js   # genera datos iniciales
node server.js
```
El API estará disponible en `http://localhost:3000/api`.

### 3. Frontend
```bash
cd mercapp-frontend
npm install
npm run dev
```
Abrir `http://localhost:5173` en el navegador.

## Endpoints del API
- `GET /api/products`: Lista todos los productos.
- `GET /api/products/:id`: Detalle de un producto.
- `POST /api/products`: Crea un nuevo producto.
- `PUT /api/products/:id`: Actualiza un producto.
- `DELETE /api/products/:id`: Elimina un producto.
- `GET /api/categories`: Lista todas las categorías.

## Funcionalidades implementadas
- [x] CRUD completo de productos con validaciones.
- [x] Búsqueda por nombre/descripción y filtro por categoría.
- [x] Carrito de compras con cantidades, total calculado y persistencia.
- [x] Formularios de alta/edición con `v-model` y validación.
- [x] Lazy loading de vistas (About, Cart) con `<Suspense>`.
- [x] Estados de carga, error y vacío con reintento.
- [x] Diseño responsivo mobile-first.
- [x] Accesibilidad básica (semántica, contraste, foco).

## Estructura del proyecto
```text
mercapp-backend/   (API)
mercapp-frontend/  (SPA)
README.md
```
