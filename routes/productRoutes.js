const express = require('express');
const router = express.Router();
const productList = require('../products')
// localhost:3000/product/-GET Request
router.get('/', (req, res) => {
    try {
        res.status(200).json({
            products: productList
        });
    } catch (error) {
        res.status(404).json({
            error: error.message
        });
    }
});

// localhost:3000/product/2 -GET Request
// Get Product by ID
router.get('/:id', (req, res) => {
    try {
        const productID=parseInt(req.params.id);
        const product=productList.find(prod=>prod.id===productID);
        if(!product){
           return  res.status(404).json({error:"Product not found"});
        }
        
        
        res.status(200).json({
            product: product
        });
    } catch (error) {
        res.status(404).json({
            error: error.message
        });
    }
});


// Update Product by ID
router.patch('/:id', (req, res) => {
    try {
        const productID=parseInt(req.params.id);
        const product=productList.find(prod=>prod.id===productID);
        if(!product){
           return  res.status(404).json({error:"Product not found"});
        }
        const {name,price,image}=req.body;
        if(name!==undefined){
            product.name=name;
        }
        if(price!==undefined){
            product.price=price;
        }   
        if(image!==undefined){
            product.image=image;
        }
        
        res.status(200).json({
            product: product
        });
    } catch (error) {
        res.status(404).json({
            error: error.message
        });
    }
});
// POST - Create a new product
router.post('/', (req, res) => {
    try {
        const { name, brand, price, category, stock, description } = req.body;
        
        // Validate required fields
        if (!name || !price) {
            return res.status(400).json({ error: "Name and price are required" });
        }
        
        // Create new product
        const newProduct = {
            id: productList.length > 0 ? Math.max(...productList.map(p => p.id)) + 1 : 1,
            name,
            brand: brand || "Unknown",
            price: parseFloat(price),
            category: category || "General",
            stock: stock || 0,
            description: description || ""
        };
        
        productList.push(newProduct);
        
        res.status(201).json({
            message: "Product created successfully",
            product: newProduct
        });
    } catch (error) {
        res.status(500).json({
            error: error.message
        });
    }
});

// Delete product by id
router.delete('/:id', (req, res) => {
    try {
        const productID=parseInt(req.params.id);
        const productIndex=productList.findIndex(prod=>prod.id===productID);
        if(productIndex==-1){
           return  res.status(404).json({error:"Product not found"});
        }
        const deletedProoduct=productList.splice(productIndex,1)
        
        res.status(200).json({
            product: deletedProoduct
        });
    } catch (error) {
        res.status(404).json({
            error: error.message
        });
    }
});



module.exports = router;