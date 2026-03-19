const mongoose = require("mongoose");
const Product = require('./models/Product');  // 🔥 updated

const products = [
    { name:"Iphone 14pro", img:"https://images.unsplash.com/photo-1678685888221-cda773a3dcdb?w=1000&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8M3x8aXBob25lJTIwMTR8ZW58MHx8MHx8fDA%3D", price:130000, desc:"very costly aukaat ke"},
    { name:"Macbook m2 pro", img:"https://images.unsplash.com/photo-1651241680016-cc9e407e7dc3?w=1000&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTF8fG1hY2Jvb2t8ZW58MHx8MHx8fDA%3D", price:250000, desc:"bilkul hi aukaat ke bahar hai"},
    { name:"Iwatch", img:"https://images.unsplash.com/photo-1551940412-b3cf2d93f831?w=1000&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Nnx8aXdhdGNofGVufDB8fDB8fHww", price:51000, desc:"ye sasta h lelo"},
    { name:"Ipad pro", img:"https://images.unsplash.com/photo-1585790050230-5dd28404ccb9?w=1000&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTJ8fGlwYWQlMjBwcm98ZW58MHx8MHx8fDA%3D", price:237900, desc:"life m kuchh cheez sirf dekhne ke liye hoti hai"},
    { name:"Airpods", img:"https://images.unsplash.com/photo-1606741965326-cb990ae01bb2?w=1000&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTZ8fGFpcnBvZHN8ZW58MHx8MHx8fDA%3D", price:2500, desc:"are yrr ye thhek h lelo"}
];

async function seedDB(){
    await Product.deleteMany({});
    await Product.insertMany(products);
    console.log("data seeded successfully");
}
module.exports = seedDB;