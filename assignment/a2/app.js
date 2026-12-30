
import express from 'express';
const myServer = express();
const port = process.env.PORT ?? 3000


//När klienten skickar json i post / put tolkar express det och gör det till ett js-objekt i req.body
myServer.use(express.json());

//myServer.use('/api');



myServer.get('/api/missions', async function (req, res, next) {
    try {
        const testing = await getMissions();
        return res.status(200).json([]);
    } catch (error) {
        next(error)
    }
});


// ---------------------- ÖVNING ----------------------


// MIDDLEWARE   
function validateId(req, res, next) {
    const ID = Number(req.params.id);

    if (!Number.isInteger(ID) || ID <= 0) {
        return res.status(400).json({ error: 'Invalid ID' });
    }

    req.validatedId = ID;

    next();
}


function validateMission(req, res, next) {
    const codeName = req.body.codename;
    const danger = req.body.danger;

    if (typeof codeName !== 'string' || codeName.trim() === '') {
        return res.status(400).json({ error: 'codename is invalid' });
    }

    if (!Number.isInteger(danger) || danger < 1 || danger > 5) {
        return res.status(400).json({ error: 'dangerlevel is invalid' });
    }

    req.validCodename = codeName;
    req.validDanger = danger;

    next();
}

function errorHandler(err, req, res, next) {
    console.error(err);

    return res.status(500).json({ error: 'Internal server error' });
}


// ROUTES 

async function getMissions() {
    throw new Error('Database connection failed');
}
// ----------------------------------------------------------

myServer.get('/api/missions/:id', validateId, function (req, res) {
    const id = req.validatedId;

    return res.status(200).json({ id: id });
});

myServer.post('/api/missions', validateMission, async function (req, res) {
    const codeName = req.validCodename;
    const dangerlevel = req.validDanger;

    return res.status(201).json({
        codename: codeName,
        danger: dangerlevel
    });
});

myServer.put('/api/missions/:id', validateId, validateMission, function (req, res) {
    const ID = req.validatedId;
    const codeName = req.validCodename;
    const dangerlevel = req.validDanger;

    return res.status(200).json({
        id: ID,
        codename: codeName,
        danger: dangerlevel
    });
});



myServer.use(errorHandler);

myServer.listen(port, function (error) {
    if (error) {
        throw error
    }
    console.log(`Server listening on http://localhost:${port}/api`)
})
