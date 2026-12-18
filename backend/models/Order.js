import mongoose from 'mongoose'

const orderSchema = new mongoose.Schema({
  customerName: {
    type: String,
    required: true
  },
  bookName: {
    type: String,
    required: true
  },
  price: {
    type: Number,
    required: true
  },
  quantity: {
    type: Number,
    required: true
  },
  totalAmount: {
    type: Number,
    required: true
  },
  paymentMethod: {
    type: String,
    default: 'Cash on Delivery'
  },
  orderStatus: {
    type: String,
    default: 'Confirmed'
  }
}, { timestamps: true })

const Order = mongoose.model('Order', orderSchema)

export default Order