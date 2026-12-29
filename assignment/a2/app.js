
import express from 'express';
const myServer = express();
const port = process.env.PORT ?? 3000


//myServer.use('/api');

myServer.listen(port, function (error) {
    if (error) {
        throw error
    }
    console.log(`Server listening on http://localhost:${port}/api`)
})