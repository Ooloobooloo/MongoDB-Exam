const express = require('express');
const cors = require('cors');
const morgan = require('morgan');
const path = require('path');
const orderRoutes = require('./routes/orderRoutes');
require('dotenv').config();
const app = express();

app.set('view engine', 'ejs');
app.set('views', path.join(__dirname, 'views'));

app.use(express.static(path.join(__dirname, '../public')));
app.use(express.json());
app.use(cors());
if (process.env.NODE_ENV === 'development') app.use(morgan('dev'));
app.use(express.urlencoded({ extended: true }));

// Định nghĩa routes
app.use('/api/orders', orderRoutes); 

module.exports = app;