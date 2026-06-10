import express from 'express';

const app = express();

// ENDPOINT: GET /hello-world
// (req,res,next) => {} called middleware function
app.get(
  '/hello-world',
  (req, res, next) => {
    console.log('GET /hello-world');
    console.log(req.path);
    console.log(req.method);
    // res.status(500).json({ message: 'hello' });
    next();
  },
  (req, res, next) => {
    console.log('SECOND');
    next();
  },
  (req, res, next) => {
    console.log('THIRD');
    res.json('TESSSSS'); // DEFAULT: 200
  }
);

// PUT /notes
app.put('/notes', (req, res, next) => {
  console.log('PUT /notes');
  res.status(403).json('TEST 403');
});

// POST /notes
app.post('/notes', (req, res, next) => {});

app.delete('/notes', (req, res, next) => {
  // LOGIC TO DELETE NOTES
});

app.patch('/notes', (req, res, next) => {});

app.listen(8000, (error) => {
  if (error) console.error(error);
  else console.log('SERVER running on port: 8000');
});

// GET ==> retrieve data
// POST ==> create new data
// PUT/PATCH ==> update data
// DELETE ==> delete data
