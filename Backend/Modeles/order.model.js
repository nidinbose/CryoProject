import mongoose from 'mongoose'


const orderSchema = new mongoose.Schema(
{
orderNumber: { type: String },
customerName: { type: String, required: true },
products: [
{
product: { type: mongoose.Schema.Types.ObjectId, ref: 'Product' },
quantity: { type: Number, required: true }
}
],
totalAmount: { type: Number },
status: { type: String, enum: ['Placed', 'Cancelled'], default: 'Placed' }
},
{ timestamps: true }
)


export default mongoose.model('Order', orderSchema)