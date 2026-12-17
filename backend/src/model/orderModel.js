const mongoose = require('mongoose');

const orderSchema = new mongoose.Schema({
    user: {
        type: mongoose.Schema.Types.ObjectId,
        ref : 'user',
        required: true
    },
    items: [
        {
            product: {
                type: mongoose.Schema.Types.ObjectId,
                ref: 'user',
                required: true
            },
            quality: {
                type: Number,
                min: 1,
                required: true
            },
            price: {
                type: Number,
                required: true
            }
        }
    ],
    address: {
        fullName: {type: String, required: true},
        street: {type: String, required: true},
        postalCode: {type:String, required: true},
        city: {type: String, required: true},
        country: {type: String, required: true}

    },
    paymentId: {
        type: String
    },
    totalAmount: {
        type: Number,
        required: true
    },
    status: {
       type: String,
       enum: ['pending', 'delivered', 'shipped'],
       default: 'pending'
    }
}, {timestamps: true}
);

const orderModel = mongoose.model("order", orderSchema);

module.exports = orderModel;