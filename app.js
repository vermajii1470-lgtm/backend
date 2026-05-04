const express = require('express');
const { connection } = require('./config/db');
const urlRouter = require('./routes/urlroute');
const { redirectUrl } = require('./controller/urlcontroller');

const app = express();

app.use(express.json());
app.use(express.urlencoded({ extended: true }));

app.get('/', (req, res) => {
    res.send('Welcome to URL Shortener');
});

app.use('/api', urlRouter);

app.get('/:shortUrl', redirectUrl);

connection('mongodb://127.0.0.1:27017/urlShortDb')
    .then(() => console.log('mongodb connected'))
    .catch(err => console.log(err));

app.listen(7000, 'localhost', () => {
    console.log('server started at http://localhost:7000');
});