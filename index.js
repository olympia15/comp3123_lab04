const express = require('express');
const SERVER_PORT = process.env.PORT || 3000;

// create an express app
const app = express();

// serve static files from the "public" directory
app.use(express.static('public'));
app.use('/index', express.static(__dirname + '/public/instruction.html'));

// middleware to parse JSON bodies
app.use(express.json());

// a GET request to /hello that returns "Hello Express JS"
app.get('/hello', (req, res) => {
    res.type('text/plain').send('Hello Express JS');
});

// a GET request to /user with query parameters for firstname and lastname
app.get('/user', (req, res) => {
    
    if(req.query.firstname === undefined || req.query.lastname === undefined) {
        res.status(400).send('Bad Request: firstname and lastname query parameters are required');
        return;
    }
    
    const firstname = req.query.firstname;
    const lastname = req.query.lastname;
    res.type('application/json');
    res.json({ status: true, data: { firstname: firstname, lastname: lastname } });
});

// a POST request to /user with path parameters for firstname and lastname
app.post('/user/:firstname/:lastname', (req, res) => {
    
    console.log(req.params);

    if(req.params.firstname === undefined || req.params.lastname === undefined) {
        res.status(400).send('Bad Request: firstname and lastname path parameters are required');
        return;
    }
    
    const firstname = req.params.firstname;
    const lastname = req.params.lastname;
    res.type('application/json');
    res.json({ status: true, data: { firstname: firstname, lastname: lastname } });
});


// {"users": [ { "firstname": "John", "lastname": "Doe" }, { "firstname": "Jane", "lastname": "Doe" } ] }
// a POST request to /users with body parameter for array of users firstname and lastname
app.post('/users', (req, res) => {
    console.log(req.body);
    res.type('application/json');
    res.json({ status: true, data: req.body });
});



// start the server
app.listen(SERVER_PORT, () => {
    console.log(`Server is running on http://localhost:${SERVER_PORT}`);
});