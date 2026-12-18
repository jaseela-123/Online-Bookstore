import { useLocation } from 'react-router-dom'
import { useState } from 'react'

function ViewBook() {
  const location = useLocation()
  const book = location.state?.book

  const [showOrderForm, setShowOrderForm] = useState(false)
  const [customerName, setCustomerName] = useState('')
  const [quantity, setQuantity] = useState(1)
  const [orderConfirmed, setOrderConfirmed] = useState(false)

  if (!book) {
    return <h2>Book details not found</h2>
  }

  const descriptions = {
    'The Alchemist': 'A beautiful story about dreams, courage and discovering your purpose.',
    'Atomic Habits': 'A practical guide to building good habits and improving yourself every day.',
    'Rich Dad Poor Dad': 'A popular book about money, financial knowledge and wealth building.',
    'Wings of Fire': 'The inspiring autobiography of Dr. APJ Abdul Kalam.',
    'Think and Grow Rich': 'A motivational book about success, goals and positive thinking.',
    'The Power of Reading': 'Discover the joy of reading and how books can improve your knowledge.'
  }

  const description = descriptions[book.title] || 'Discover this interesting book and enjoy reading it.'

  const confirmOrder = async (e) => {
    e.preventDefault()

    try {
      const response = await fetch('http://localhost:5000/api/orders', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({
          customerName: customerName,
          bookName: book.title,
          price: book.price,
          quantity: Number(quantity),
          totalAmount: book.price * Number(quantity),
          paymentMethod: 'Cash on Delivery'
        })
      })

      const data = await response.json()

      if (!response.ok) {
        throw new Error(data.message || 'Order failed')
      }

      setOrderConfirmed(true)
      alert('Order saved successfully!')

    } catch (error) {
      console.log('Order Error:', error)
      alert('Order failed. Please try again.')
    }
  }

  return (
    <div className="books-page">
      <h1>{book.title}</h1>

      <h2>₹{book.price}</h2>

      <h3>Book Description</h3>
      <p>{description}</p>

      {!orderConfirmed && (
        <button onClick={() => setShowOrderForm(true)}>
          Place Your Order
        </button>
      )}

      {showOrderForm && !orderConfirmed && (
        <form onSubmit={confirmOrder}>
          <h2>Order Form</h2>

          <input
            type="text"
            placeholder="Enter Customer Name"
            value={customerName}
            onChange={(e) => setCustomerName(e.target.value)}
            required
          />

          <input
            type="number"
            placeholder="Enter Quantity"
            min="1"
            value={quantity}
            onChange={(e) => setQuantity(e.target.value)}
            required
          />

          <h3>Payment Method</h3>
          <p>Cash on Delivery (COD)</p>

          <button type="submit">
            Confirm Order
          </button>
        </form>
      )}

      {orderConfirmed && (
        <div>
          <h2>Order Confirmed!</h2>
          <p>Thank you, {customerName}!</p>
          <p>Book: {book.title}</p>
          <p>Quantity: {quantity}</p>
          <p>Payment: Cash on Delivery</p>
          <h3>Total Amount: ₹{book.price * Number(quantity)}</h3>
          <p>Your order has been confirmed successfully.</p>
        </div>
      )}
    </div>
  )
}

export default ViewBook