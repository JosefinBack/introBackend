// Express-servern 
import express from 'express';
import router from './src/routes.js';

const app = express();
const port = process.env.PORT ?? 3000;

app.use('/api', router);

app.listen(port, function (error) {
    if (error) {
        throw error;
    }
    console.log(`Server listening on http://localhost:${port}/api`);
});
