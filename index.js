const express = require ('express')
const mongoose = require ('mongoose');  
const Product = require('./models/product.model.js'); // Import the Product model
const productRoute = require('./routes/product.route.js'); // Import the product routes 
const app = express()
app.use(express.json()); // Middleware to parse JSON bodies
app.use(express.urlencoded({extended: false}));

//routes
app.use("/api/products", productRoute);

app.get('/', (req, res) => {
    res.send('Hello World! from node API got updated now');

});



mongoose.connect('mongodb://localhost:27017/mydatabase', { useNewUrlParser: true, useUnifiedTopology: true })
  .then(() => {
    console.log('Connected to MongoDB');
    app.listen(3000, () => {
        console.log('Server is running on port 3000');
});
})
    .catch(err => {
        console.error('Error connecting to MongoDB:', err);
    });