//import express from 'express'; 
const express = require('express');
const app = express();

//Define your middleware here
app.use(express.json());

//Create your data storage
const products = [];
let nextId = 1;

const Allowed_currencies = ['USD', 'EUR', 'GBP', 'JPY', 'CAD', 'AUD'];


//Create your product
app.post('/api/products', (req, res) => {
    const { name, description, categories, brand, size, price, currency, quantity, colour, location } = req.body;
    if (!name || !description || !categories || !brand || !size || !price || !currency || !quantity || !colour || !location) {
        return res.status(400).json({ error: 'All fields are required' });
    }
    if (!Allowed_currencies.includes(currency)) {
        return res.status(400).json({ error: 'Invalid currency' });
    }
    if (typeof price !== 'number'|| price < 0 ||!Number.isInteger(quantity) || quantity < 0 ) {
        return res.status(400).json({ error: 'Price must be a number of 0 or more and quantity must be a whole number of 0 or more' });
    }
    
    const productCurrency = String(currency).toUpperCase();
    if (!Allowed_currencies.includes(productCurrency)) {
        return res.status(400).json({ error: `Currency must be one of: ${Allowed_currencies.join(', ')}` });
    }
    
    const newProduct = {
        id: nextId++,
        name,
        description,
        categories,
        brand,
        size,
        colour,
        price,
        currency: productCurrency,
        quantity,
        location,
        createdAt: new Date().toISOString() 
    };
    products.push(newProduct);
    res.status(201).json(newProduct);
});

app.get('/api/products', (req, res) => {
    res.json(products);
});



//Define your routes here
app.get('/', (req, res) => {
    res.send('Welcome to Bioade Empire!');
}) 



app.get('/api/data', (req, res) => {
    const data = {
        name: 'Bioade Empire',
        description: 'A sample API built with Express.js',
        timestamp: new Date().toISOString() 
    };
    res.json(data);
});



//define your port
const PORT = 3000;

app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`);
});