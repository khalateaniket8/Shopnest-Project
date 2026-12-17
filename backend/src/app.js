const express = require('express');
const cors = require('cors');
const authRouter = require('./routes/authRoute');
const productRouter = require('./routes/productRoute');
const orderRouter = require('./routes/orderRoute');
const paymentRouter = require('./routes/paymentRoute');
const analyticsRouter = require('./routes/analyticsRoute');


const app = express();

app.use(express.json());

app.use(cors());
app.use('/api/auth', authRouter);
app.use('/api/products', productRouter);
app.use('/api/orders', orderRouter);
app.use('/api/payment',paymentRouter);
app.use('/api/analytics', analyticsRouter);

module.exports = app;