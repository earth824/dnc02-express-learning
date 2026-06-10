import express from 'express';

const productRouter = express.Router();

productRouter.post('/', (req, res, next) => {
  // CREATE PRODUCT
  // VALIDATE INPUT
  // INSERT NEW DATA INTO DATABASE
  // SENT RESPOSNSE
});
productRouter.get('/', (req, res, next) => {});
productRouter.get('/:productId', (req, res, next) => {});
productRouter.put('/:productId', (req, res, next) => {});
productRouter.delete('/:productId', (req, res, next) => {});

export { productRouter };
