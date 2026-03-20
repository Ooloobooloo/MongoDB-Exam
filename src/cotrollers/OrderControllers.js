const orderService = require('../services/orderService');


exports.seedOrders = async (req, res) => {
    const sampleData = [{
        orderid: 1,
        products: [
            { product_id: "quanau", product_name: "quan au", size: "XL", price: 10, quantity: 1 },
            { product_id: "somi", product_name: "ao so mi", size: "XL", price: 10.5, quantity: 2 }
        ],
        total_amount: 31,
        delivery_address: "Hanoi"
    }];
    const result = await orderService.insertOrders(sampleData);
    res.json({ message: "Inserted successfully", result });
};


exports.updateAddress = async (req, res) => {
    const { id } = req.params;
    const { address } = body;
    await orderService.updateAddress(id, address);
    res.json({ message: "Address updated" });
};


exports.getReport = async (req, res) => {
    const orders = await orderService.getAllOrders();
    const grandTotal = await orderService.calculateGrandTotal();
    const somiCount = await orderService.countSomiProducts();
    
    res.json({
        orders,      
        grandTotal,  
        somiCount    
    });
};


exports.deleteOrder = async (req, res) => {
    await orderService.deleteOrder(req.params.id);
    res.json({ message: "Order deleted" });
};