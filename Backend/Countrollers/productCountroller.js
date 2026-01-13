import Product from '../Modeles/product.model.js'


export async function createProduct(req, res, next) {
  try {
    const { name, sku, price, stock } = req.body
    if (!name || !sku || price == null || stock == null) {
      return res.status(400).json({
        message: 'All fields are required'
      })
    }
    const existingProduct = await Product.findOne({ sku })
    if (existingProduct) {
      return res.status(409).json({
        message: 'SKU already exists'
      })
    }
    const product = await Product.create({
      name,
      sku,
      price,
      stock
    })

    return res.status(201).json(product)
  } catch (error) {
    next(error)
  }
}

export async function getProducts(req, res, next) {
  try {
    const products = await Product.find().sort({ createdAt: -1 })
    return res.status(200).json(products)
  } catch (error) {
    next(error)
  }
}


export async function updateProduct(req, res, next) {
  try {
    const { id } = req.params

    const product = await Product.findById(id)
    if (!product) {
      return res.status(404).json({
        message: 'Product not found'
      })
    }

    const updatedProduct = await Product.findByIdAndUpdate(
      id,
      req.body,
      { new: true, runValidators: true }
    )

    return res.status(200).json(updatedProduct)
  } catch (error) {
    next(error)
  }
}


export async function deleteProduct(req, res, next) {
  try {
    const { id } = req.params

    const product = await Product.findById(id)
    if (!product) {
      return res.status(404).json({
        message: 'Product not found'
      })
    }

    await product.deleteOne()

    return res.status(200).json({
      message: 'Product deleted successfully'
    })
  } catch (error) {
    next(error)
  }
}
