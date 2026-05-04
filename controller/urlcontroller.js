const { urlMod } = require('../model/urlModel');
const { nanoid } = require('nanoid');

async function generateUrl(req, res) {
    try {
        const { actualurl } = req.body;

        if (!actualurl) {
            return res.status(400).json({ err: 'URL is mandatory' });
        }

        const shortUrl = nanoid(8);

        const url = await urlMod.create({
            shortUrl,
            actualurl,
        });

        return res.status(201).json({
            ...url.toObject(),
            fullUrl: `http://localhost:7000/${shortUrl}`
        });
    } catch (error) {
        return res.status(500).json({
            err: error.message,
        });
    }
}

async function redirectUrl(req, res) {
    try {
        const { shortUrl } = req.params;

        const url = await urlMod.findOne({ shortUrl });

        if (!url) {
            return res.status(404).json({ err: 'URL not found' });
        }

        return res.redirect(url.actualurl);
    } catch (error) {
        return res.status(500).json({
            err: error.message,
        });
    }
}

module.exports = { generateUrl, redirectUrl };