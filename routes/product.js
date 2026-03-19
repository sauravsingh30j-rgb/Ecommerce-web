const express = require('express');
const Product = require('../models/Product'); // ✅ fixed
const router = express.Router();

router.get('/products', async (req, res) => {
    let products = await Product.find({});
    res.render('products/index', { products });
});

module.exports = router;