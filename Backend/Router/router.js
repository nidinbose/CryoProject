import { Router } from "express";
import * as Order from '../Countrollers/orderCountroller.js'
import * as Product from '../Countrollers/productCountroller.js'
import { authMiddleware } from "../Middelewares/authMiddleware.js";

const router=Router()





router.route('/createOrder').post(Order.createOrder)
router.route('/getOrders').get(Order.getOrders)
router.route('/getOrder/:id').get(Order.getOrderById)



router.route('/createProduct').post(Product.createProduct)
router.route('/getProducts').get(Product.getProducts)
router.route('/updateProduct/:id').put(Product.updateProduct)
// router.route('/updateProduct/:id').put(Product.updateProduct)
router.route('/deleteProduct/:id').delete(Product.deleteProduct)



export default router