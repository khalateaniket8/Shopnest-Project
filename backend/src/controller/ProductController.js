const productModel = require("../model/productModel");
const cloudinary = require("../config/cloudinary");

//getProducts
const getProducts = async(req, res) => {
    try{
    const products = await productModel.find({});
      res.json(products);
    } catch(error){
        res.status(500).json({
            message: "Server error"
        })
    };
};

const getProductById = async(req, res) => {
    try{
    const product = await productModel.findById(req.params.id);
    res.json(product);
    } catch(error){
        res.status(500).json({
            message: "Server error"
        })
    };
};


const createProduct = async (req, res) => {
    try {
        const { name, description, category, price, stock } = req.body;

        let imageUrl = '';

        if (req.file) {
            const result = await cloudinary.uploader.upload(req.file.path);
            imageUrl = result.secure_url;
        }

        const product = new productModel({
            name,
            description,
            stock,
            price,
            category,
            imageUrl
        });

        const savedProduct = await product.save();

        res.status(201).json(savedProduct);

    } catch (error) {
        console.log("CREATE PRODUCT ERROR:", error);

        res.status(500).json({
            message: error.message
        });
    }
};


const updateProduct = async(req, res) => {
    try{
 const {name, description , price, stock, category} = req.body;

 const product = await productModel.findById(req.params.id);
 if(product){
    product.name = name || product.name;
    product.description = description || product.description;
    product.category = category || product.category;
    product.price = price || product.price;
    product.stock = stock || product.stock;
    if(req.file){
    const result = await cloudinary.uploader.upload(req.file.path);
    product.imageUrl = result.secure_url;
 }
const savedProduct = await product.save();
 res.json(savedProduct);
 } else {
    res.status(401).json({
        message: "Product Not found"
    })
 };

} catch(error){
    res.status(500).json({
        message: "Server error"
    });
}
};

const deleteProduct = async(req, res) => {
    try{
 const product = await productModel.findByIdAndDelete(req.params.id);

 if(product){
     await product.remove();
    res.status(201).json({
        message: "Product Removed"
    });
 }else {
    res.status(403).json({
        message: "Product Not found"
    })
 }
} catch(error){
    res.status(500).json({
        message: "Server error"
    });
};
}

module.exports = {getProducts, getProductById, createProduct, updateProduct, deleteProduct};