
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


// myServer.put('/api/missions/:id', function (req, res) {
//     const id = Number(req.params.id);
//     const codeName = req.body.codename;
//     const danger = req.body.danger;

//     if (!Number.isInteger(id) || id <= 0) {
//         return res.status(400).json({ error: 'Invalid id' });
//     }

//     if (typeof codeName !== 'string' || codeName.trim() === "") {
//         return res.status(400).json({ error: 'Invalid codename' });
//     }

//     if (!Number.isInteger(danger) || danger < 1 || danger > 5) {
//         return res.status(400).json({ error: 'Invalid dangerlevel' });
//     }

//     return res.status(200).json({
//         id: id,
//         codename: codeName,
//         danger: danger
//     });
// })