import express from 'express';

const app = express();

// DYNAMIC PATH
// ex. PUT /products/xxx
app.put('/products/:productId', (req, res, next) => {});
// READ PATH PARAMETER ===> req.params
// ex. GET /orders/year/2026/month/3 ===> { year: '2026', month: '3' }
app.get('/orders/year/:year/month/:month', (req, res, next) => {
  const params = req.params;
  console.log(params);
});

// READ QUERY STRING: ?search=shoe ===> req.query ( { search: 'shoe' } )
app.get('/products', (req, res, next) => {
  const query = req.query;
  console.log(query);
});

// READ BODY ===> req.body: use with built in middleware: express.json()
app.use(express.json()); // parse request body (string to javascript object)
app.post('/auth/login', (req, res, next) => {
  const body = req.body;
  console.log(body);
});

app.listen(8000, (error) => {
  if (error) console.error(error);
  else console.log('server running on port: 8000');
});
