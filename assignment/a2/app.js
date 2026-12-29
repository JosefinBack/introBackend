
import express from 'express';
const myServer = express();
const port = process.env.PORT ?? 3000


//myServer.use('/api');



myServer.get('/api/missions', function (req, res) {
    return res.status(200).json([]);
});







myServer.listen(port, function (error) {
    if (error) {
        throw error
    }
    console.log(`Server listening on http://localhost:${port}/api`)
})

