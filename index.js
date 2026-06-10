import express from 'express';
import { authRouter } from './routes/auth.route.js';
import { productRouter } from './routes/product.route.js';

const app = express();

app.use('/auth', authRouter);
app.use('/products', productRouter);

app.listen(8000, (error) => {
  if (error) console.error(error);
  else console.log('server running on port: 8000');
});

// REAL WORLD PROJECT: REST API
// ex. E-COMMERCE
// AUTHENTICATION: register, login, optional: forget-password, confirm email, etc.
// DESIGN FOR AUTHENTICATION: prefix path with /auth
// register: POST /auth/register
// login: POST /auth/login
// forget-password: POST /auth/forget-password

// app.post('/auth/register', (req, res, next) => {});
// app.post('/auth/login', (req, res, next) => {});
// app.post('/auth/forget-password', (req, res, next) => {});

// PRODUCT: create product, get all product, get product by category, get product by id, update product, delete product, etc.
// DESIGN FOR PRODUCT: prefix path with /products
// create product: POST /products
// get all product: GET /products
// get product by category: GET /products?category=shoe
// get product by id: GET /products/:productId
// update product: PUT /products/:productId
// delete product: DELETE /products/:productId

// app.post('/products', (req, res, next) => {});
// app.get('/products', (req, res, next) => {});
// app.get('/products/:productId', (req, res, next) => {});
// app.put('/products/:productId', (req, res, next) => {});
// app.delete('/products/:productId', (req, res, next) => {});
