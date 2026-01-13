import Order from '../Modeles/order.model.js'
import Product from '../Modeles/product.model.js'


export async function createOrder(req, res, next) {
  try {
    const { customerName, products } = req.body

    if (!customerName || !products || products.length === 0) {
      return res.status(400).json({
        message: 'Customer name and products are required'
      })
    }

    let totalAmount = 0
    const productUpdates = []

    for (const item of products) {
      if (!item.product || !item.quantity || item.quantity <= 0) {
        return res.status(400).json({
          message: 'Invalid product or quantity'
        })
      }

      const product = await Product.findById(item.product)
      if (!product) {
        return res.status(404).json({
          message: 'Product not found'
        })
      }

      if (product.stock < item.quantity) {
        return res.status(400).json({
          message: `Insufficient stock for ${product.name}`
        })
      }

      totalAmount += product.price * item.quantity

      productUpdates.push({
        id: product._id,
        quantity: item.quantity
      })
    }
    for (const item of productUpdates) {
      await Product.findByIdAndUpdate(
        item.id,
        { $inc: { stock: -item.quantity } },
        { runValidators: true }
      )
    }

    const order = await Order.create({
      customerName,
      products,
      totalAmount,
      orderNumber: `ORD-${Date.now()}`,
      status: 'Placed'
    })

    return res.status(201).json(order)
  } catch (error) {
    next(error)
  }
}

export async function getOrders(req, res, next) {
  try {
    const orders = await Order.find()
      .populate('products.product')
      .sort({ createdAt: -1 })

    return res.status(200).json(orders)
  } catch (error) {
    next(error)
  }
}

export async function getOrderById(req, res, next) {
  try {
    const order = await Order.findById(req.params.id)
      .populate('products.product')

    if (!order) {
      return res.status(404).json({
        message: 'Order not found'
      })
    }

    return res.status(200).json(order)
  } catch (error) {
    next(error)
  }
}
