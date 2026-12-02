var express = require('express');
var router = express.Router();
var request = require('request');

router.get('/', function(req, res, next) {
    request({
        url: 'https://dog.ceo/api/breeds/image/random',
        json: true
    }, function(error, response, body) {
        if (!error && response.statusCode === 200) {
            res.json(body);
        } else {
            res.status(500).send('データの取得に失敗しました');
        }
    });
});

module.exports = router;