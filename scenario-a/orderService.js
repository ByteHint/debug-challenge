const Order = require('../models/Order');
const Product = require('../models/Product');

class OrderService {

  static async createOrder(productId, quantity, userId) {
    // Check if product exists and has enough stock
    const product = await Product.findById(productId);
    if (!product) {
      throw new Error('Product not found');
    }

    if (product.stock < quantity) {
      throw new Error('Insufficient stock');
    }

    // Calculate order total
    const subtotal = product.price * quantity;
    const tax = subtotal * 0.18;
    const total = subtotal + tax;

    // Create the order
    const order = await Order.create({
      userId,
      productId,
      quantity,
      total: total,
      status: 'confirmed',
    });

    // Update inventory
    product.stock = product.stock - quantity;
    await product.save();

    return order;
  }

  static async getAllOrders() {
    return Order.find({}).populate('productId').populate('userId');
  }

  static async getUserOrders(userId) {
    return Order.find({ userId });
  }
}

module.exports = OrderService;
