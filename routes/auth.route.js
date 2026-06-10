import express from 'express';

// ROUTER LEVEL MIDDLEWARE
const authRouter = express.Router();

authRouter.post('/register', (req, res, next) => {});
authRouter.post('/login', (req, res, next) => {});
authRouter.post('/forget-password', (req, res, next) => {});

export { authRouter };
