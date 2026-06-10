import express from 'express';

const app = express();

app.get('/products', (req, res, next) => {
  res.json('PRODUCT LIST');
});

// NOT FOUND MIDDLEWARE
app.use((req, res) => {
  res.status(404).json({
    message: `The requested url: ${req.method} ${req.path} not found`
  });
});

app.listen(8000, (error) => {
  if (error) console.error(error);
  else console.log('server running on port: 8000');
});
