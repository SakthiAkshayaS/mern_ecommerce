const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');

const app = express();
const port = 3000;

// MIDDLEWARES (JSON & CORS parse panna)
app.use(express.json());  
app.use(cors());

// CONNECTING MONGODB (127.0.0.1 exact network block safe configuration)
mongoose.connect('mongodb://127.0.0.1:27017/mernDB')
  .then(() => console.log('Connected to MongoDB Successfully!'))
  .catch((err) => console.log('Error connecting to MongoDB:', err));

// MONGOOSE SCHEMA & MODEL
const productSchema = new mongoose.Schema({
    name: String,
    description: String,
    price: Number
});
const Products = mongoose.model('Products', productSchema);


// -------- ALL FUNCTIONAL API ROUTES --------

// 1. Home Route
app.get('/', (req, res) => {
    res.send('Hello from get request');
});

// 2. Details Route
const details = [{ "name": "Ramu", "age": 21, "dept": "ECE" }];
app.get('/details', (req, res) => {
    res.json(details);
});

// 3. GET Products Route - DB-la irundhu products fetch panna
app.get('/products', async (req, res) => {
    try {
        const products = await Products.find();
        res.send(products);
    } catch (err) {
        res.status(500).send("Error fetching products: " + err);
    }
});

// 4. POST Products Route - INGEA DHAAN FIX PANNIRUKEN ⚠️ (async / await added)
app.post('/products', async (req, res) => {
    try {
        const product = new Products({
            name: req.body.name,
            description: req.body.description,
            price: req.body.price    
        });
        
        const savedProduct = await product.save(); // Saves values securely in mongoDB 
        res.status(201).send(savedProduct);
    } catch (err) {
        res.status(500).send("Error saving product: " + err);
    }
});


// SERVER LISTEN
app.listen(port, () => {
    console.log(`Server is running!`);
    console.log(`Click to open: http://localhost:${port}/products`);
});
