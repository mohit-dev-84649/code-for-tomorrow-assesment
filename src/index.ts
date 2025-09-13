import dotenv from 'dotenv';
dotenv.config();

import express from 'express';
import { errorHandler } from './middleware/error-handler.middleware';
import authRouter from './routes/auth.router';
import categoryRouter from './routes/category.router';
import { authenticate } from './middleware/authenticate.middleware';

let app = express();

app.use(express.json());
app.use(express.urlencoded({ extended: true }));

app.use(authRouter);
app.use(categoryRouter);

// last middleware for error handler
app.use(errorHandler);

app.listen(3000, () => {
    console.log('app is listening on 3000');
})