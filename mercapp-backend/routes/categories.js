const express = require('express');
const router = express.Router();
const fs = require('fs');
const path = require('path');

const dataPath = path.join(__dirname, '..', 'data', 'categories.json');

router.get('/', (req, res, next) => {
  try {
    const categories = JSON.parse(fs.readFileSync(dataPath, 'utf8'));
    res.json(categories);
  } catch (err) {
    next(err);
  }
});

module.exports = router;
