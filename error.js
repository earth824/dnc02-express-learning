import express from 'express';

const app = express();

app.use(express.json());
// RATE LIMIT MIDDLEWARE, CORS MIDDLEWARE, IMPLEMENT LATER

// MIDDLEWARE STRUCTURE: (req,res,next) => {}

// ROUTING MIDDLEWARE
// app.METHOD(path, ...middleware)

// APPLICATION MIDDLEWARE
// app.use(middleware)
app.use((req, res, next) => {
  // console.log(req.body);
  console.log('MID#1');
  // next(); // if call next without parameter ==> normal middleware
  next('ABCDEFGH'); // if call next with parameter ==> error handling middleware
});

// app.get('/', (req, res, next) => {
//   console.log('GET /');
// });

app.use((req, res, next) => {
  console.log('MID#2');
  next();
});

// ERROR HANDLING MIDDLEWARE: (err, req, res, next) => {}
app.use((err, req, res, next) => {
  console.log(err);
  console.log('ERROR MID#1');
  next(new Error('AAAAAAA'));
});

app.use((req, res, next) => {
  // r.toUpperCase();
  console.log('MID#3');
});

app.use((err, req, res, next) => {
  // console.log(err);
  console.log('ERROR MID#2');
});

app.listen(8000, (error) => {
  if (error) console.error(error);
  else console.log('server running on port: 8000');
});

// APLICATION MIDDLEWARE: express.json(), cors()
// ROUTING MIDDLEWARE: /auth, /products, ...
// APPLICATION MIDDLEWARE: not found middleware
// ERROR HANDLING MIDDLEWARE
