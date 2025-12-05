// console.log("App.js loaded successfully.");
// var messenger = require('./Greetings.js');
// messenger.printer("Muhammad");
// const os = require('os');
// console.log("Operating System Info:");
// console.log("Platform: " + os.platform());
// console.log("current directory:" + os.homedir());
// console.log(__dirname);
// console.log("Total Memory: " + os.totalmem() + " bytes");

const express = require('express')
const app = express()
const port = 3000

// Middleware to parse JSON
app.use(express.json())

// Import product routes
const productRoutes = require('./routes/productRoutes')

// Use product routes
app.use('/products', productRoutes)

app.get('/', (req, res) => {
  res.send('Hello World!')
})

app.listen(port, () => {
  console.log(`Example app listening on port ${port}`)
})
