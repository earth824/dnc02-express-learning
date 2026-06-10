import express from 'express';

const app = express();

// MIDDLEWARE STACK (SERIE OF MIDDLEWARE): M1 => M2 => M3 => ...
// Structure: (req,res,next) => {}
// Special type of middleware (error handling middleware): (err, req, res, next) => {}

// ROUTING MIDDLEWARE app.METHOD(path, ...middleware). eg. app.get('/todos', (req,res,next) => {})
// This middleware wiil be fired if ENDPOINT is GET /products
app.get('/products', (req, res, next) => {});

// POST /products ===> create new products (name, price, image)
app.post(
  '/products',
  (req, res, next) => {
    // check if price is valid: price must be a positive number
    // if (price <=0) res.status(400).json({ message: 'price must be greater than zero' })
    req.blabla = 'arayyyy';
    next();
  },
  (req, res, next) => {
    // INSERT INTO products(name, price, image) VALUES (?, ?, ?)
    console.log(req.blabla);
    res.status(201).json({ message: 'Product created successfully' });
  }
);

app.listen(8000, (error) => {
  if (error) console.error(error);
  else console.log('server running on port 8000');
});
