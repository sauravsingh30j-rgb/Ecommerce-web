const express = require('express');
const app = express();
const path = require('path'); 
const mongoose = require('mongoose');
const seedDB = require("./seed");
const productRoutes=require('./routes/product')

mongoose.connect('mongodb://127.0.0.1:27017/ecommerce')
.then(async () => {
    console.log("Db connected successfully");
    await seedDB(); 
})
.catch(err => console.log(err));

app.set('view engine', 'ejs'); 
app.set('views', path.join(__dirname,'views'));
app.use(express.static(path.join(__dirname, 'public')));

app.get('/', (req, res) => {
    res.send("Welcome to Ecommerce Website");
});

//seedDB();
app.use(productRoutes);
app.listen(8080, () => {
    console.log('Server is running on port 8080');
});




