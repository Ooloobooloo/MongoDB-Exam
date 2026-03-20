const Order = require('../models/OrderModel');

class OrderService {
    // Câu 2: Insert many documents [cite: 32]
    async insertOrders(data) {
        return await Order.insertMany(data);
    }

    // Câu 3: Edit delivery_address by orderid [cite: 33]
    async updateAddress(orderid, newAddress) {
        return await Order.updateOne({ orderid }, { $set: { delivery_address: newAddress } });
    }

    // Câu 4: Remove an order [cite: 34]
    async deleteOrder(orderid) {
        return await Order.deleteOne({ orderid });
    }

    // Câu 5: Read all orders [cite: 35]
    async getAllOrders() {
        return await Order.find({});
    }

    // Câu 6: Calculate total amount [cite: 37]
    async calculateGrandTotal() {
        const result = await Order.aggregate([
            { $group: { _id: null, total: { $sum: "$total_amount" } } }
        ]);
        return result[0]?.total || 0;
    }

    // Câu 7: Count total product_id equal "somi" [cite: 38]
    async countSomiProducts() {
        const result = await Order.aggregate([
            { $unwind: "$products" },
            { $match: { "products.product_id": "somi" } },
            { $count: "count" }
        ]);
        return result[0]?.count || 0;
    }
}

module.exports = new OrderService();