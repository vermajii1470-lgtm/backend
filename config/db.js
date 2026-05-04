const mongoose = require('mongoose');

async function connection(url = process.env.MONGO_URI || 'mongodb://127.0.0.1:27017/urlShortDb') {
    return mongoose.connect(url);
}

module.exports = { connection };