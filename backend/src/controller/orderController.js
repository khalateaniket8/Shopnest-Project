const orderModel = require('../model/orderModel');
const sendEmail = require('../utils/sendEmail');

//create order 
const createOrder = async(req , res) => {
    try{
    const {items, address,totalAmount, paymentId } = req.body;
    if(!items || !address || !totalAmount || items.length === 0){
        return res.status(400),json({
            message: 'Invalid order data'
        });
    }else {
        const order = new orderModel({
            user: req.user._id,
            items,
            address,
            totalAmount,
            paymentId
        });
        await order.save();

      const message = `Dear Customer, your order has been successfully placed! Total Amount: ₹${totalAmount}. Thank you for shopping with ShopNest!`;

      await sendEmail(req.user.email, 'order created', message);

      res.status(201).json({
        message: "order created succesfully", order
      });
    };
    } catch(error){
        res.status(500).json({
            message: "server error"
        });
    };
};

// getOrders admin 
const getOrders = async(req, res) => {
    try{
    const orders = await orderModel.find({}).populate('user', 'id name')
    res.json(orders);
    } catch(error){
        res.status(500).jspn({
            message: "Error fetching orders", error
        });
    };
};

//myorders 
const myOrders = async(req, res) => {
    try{
        const order = await orderModel.find({user: req.user._id}).populate('items.productId', 'name price');
        res.json(order);
    } catch(error){
        res.status(500).json({
            message: "error fetching order", error
        });
    };
};

//updateOrderStatus
const UpdateOrderStatus = async(req, res) => {
    const {status} = req.body;
    const order = await orderModel.findByIdAndUpdate(req.params.id);
    if(order){
        order.status = status;
        await order.save();
        res.json({ message: " order status updates", order});
    };
};

module.exports = {createOrder, myOrders, UpdateOrderStatus, getOrders};