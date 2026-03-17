const Order = require('../models/Order');
const Product = require('../models/Product');

exports.createOrder = async (req, res) => {
    try {
        const { productId } = req.body;

        if (!productId) {
            return res.status(400).json({ msg: 'Product ID required' });
        }

        const product = await Product.findById(productId)
            .populate('sellerId', 'name email phone');

        if (!product) {
            return res.status(404).json({ msg: 'Product not found' });
        }

        if (product.status === 'sold') {
            return res.status(400).json({ msg: 'Item already sold' });
        }

        if (product.sellerId._id.toString() === req.user.id) {
            return res.status(400).json({ msg: 'Cannot buy own product' });
        }

        const order = new Order({
            productId: product._id,
            buyerId: req.user.id,
            sellerId: product.sellerId._id,
            productTitle: product.title,
            productImage: product.image,
            amount: product.price
        });

        await order.save();

        product.status = 'sold';
        product.soldTo = req.user.id;

        await product.save();

        const populated = await Order.findById(order._id)
            .populate('productId')
            .populate('sellerId', 'name email phone')
            .populate('buyerId', 'name email phone');

        res.json(populated);

    } catch (err) {
        console.error(err.message);
        res.status(500).send('Server Error');
    }
};

exports.getMyOrders = async (req, res) => {
    try {
        const orders = await Order.find({ buyerId: req.user.id })
            .populate('productId')
            .populate('sellerId', 'name email phone')
            .sort({ createdAt: -1 });

        res.json(orders);

    } catch (err) {
        console.error(err.message);
        res.status(500).send('Server Error');
    }
};