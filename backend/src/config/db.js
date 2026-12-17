const mongoose = require('mongoose');

const connectDB = async () => {
    try{
    await mongoose.connect(process.env.MONGO_URI);
    console.log("DataBase is connected successfully");
    }
    catch(error){
        console.log("DataBase error failed");
    }
};

module.exports = connectDB;