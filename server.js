const express = require('express');
const mongoose = require('mongoose');

const app = express();

app.get('/', (req, res) => {
    res.send("Online Food Delivery System Running");
});

app.listen(3000, () => {
    console.log("Server running on port 3000");
});