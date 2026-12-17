const express = require('express');
const router = express.Router();
const {admin} = require('../middleware/adminMiddleware');
const {protect} = require('../middleware/authMiddleware');
const multer = require('multer');
const {getProducts, getProductById, createProduct, updateProduct, deleteProduct} = require('../controller/ProductController');

const upload = multer({dest: 'upload/'});

//all products
router.route('/').get(getProducts).post(protect, admin,upload.single('imageUrl'), createProduct);

//single product
router.route('/:id').get(getProductById).put(protect, admin,upload.single('imageUrl'), updateProduct).delete(protect, admin,upload.single('imageUrl'), deleteProduct);

module.exports = router;