import dotenv from 'dotenv';
dotenv.config();
import express from 'express';
let app = express();
app.listen(3000, () => {
    console.log('app is listening on 3000');
});
