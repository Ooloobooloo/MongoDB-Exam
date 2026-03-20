const express = require('express');
const router = express.Router();
const { 
    seedOrders, 
    updateAddress, 
    deleteOrder, 
    getReport 
} = require('../controllers/orderController');


router.get('/seed', seedOrders);


router.put('/update-address/:id', updateAddress);


router.delete('/delete/:id', deleteOrder);


router.get('/report', getReport);

module.exports = router;