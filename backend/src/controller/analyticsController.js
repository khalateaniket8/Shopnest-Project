const userModel = require('../model/userModel');
const productModel = require('../model/productModel');
const orderModel = require('../model/orderModel');

const getAdminStats = async(req, res) => {
    try {
        const totalUsers = await userModel.countDocuments({role: 'user'});
        const totalOrders = await orderModel.countDocuments({});
        const totalProduct = await productModel.countDocuments({});

        const orders = await orderModel.find({});

        const totalRevenueData = orders.reduce(
            (acc, order) => acc + order.totalAmount, 0
        );

        res.json({
            totalUsers,
            totalOrders,
            totalProduct,
            totalRevenueData
        });

    } catch(error) {
        res.status(500).json({
            message: "Error fetching admin stats",
            error: error.message
        });
    }
};

module.exports = {getAdminStats};