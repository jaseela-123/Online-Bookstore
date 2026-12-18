import {useEffect, useState} from 'react'
import { useNavigate } from 'react-router-dom'
function Books() {
  const navigate = useNavigate()
  const [title, setTitle] = useState('')
 const [price, setPrice] = useState('')
 const [books, setBooks] = useState([])

  const [loading, setLoading] = useState(true)
  const [editId, setEditId] = useState(null)
const [editTitle, setEditTitle] = useState('')
const [editPrice, setEditPrice] = useState('')
const [editAvailability, setEditAvailability] = useState('Available')
   useEffect(() => {
    fetch('http://localhost:5000/api/books')
      .then((response) => response.json())
      .then((data) => {
        setBooks(data)
        setLoading(false)
      })
      .catch((error) => {
        console.log('Error fetching books:', error)
        setLoading(false)
      })
  }, []) 
   const addBook = async () => {
  try {
    const response = await fetch('http://localhost:5000/api/books', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json'
      },
      body: JSON.stringify({
        title: title,
        price: Number(price)
      })
    })

    const data = await response.json()

    setBooks([...books, data])
    setTitle('')
    setPrice('')
    alert('Book added successfully!')
  } catch (error) {
    console.log('Error adding book:', error)
  }

}
  const startEdit = (book) => {
  setEditId(book._id)
  setEditTitle(book.title)
  setEditPrice(book.price)
  setEditAvailability(book.availability || 'Available')

}

const updateBook = async (id) => {
  try {
    const response = await fetch(`http://localhost:5000/api/books/${id}`, {
      method: 'PUT',
      headers: {
        'Content-Type': 'application/json'
      },
      body: JSON.stringify({
        title: editTitle,
        price: Number(editPrice),
        availability: editAvailability
      })
    })

    const updatedBook = await response.json()

    setBooks(books.map((book) =>
      book._id === id ? updatedBook : book
    ))

    setEditId(null)
    setEditTitle('')
    setEditPrice('')
    setEditAvailability('Available')

    alert('Book updated successfully!')
  } catch (error) {
    console.log('Error updating book:', error)
  }
}

if (loading) {
  return <h2>Loading books...</h2>
}

  if (loading) {
    return <h2>Loading books...</h2>
  }

  return (
    <div className="books-page">
      <h1>Our Book Collection</h1>
      <p>Explore our collection of amazing books.</p>
<div className="add-book-form">
  <h2>Add New Book</h2>

  <input
    type="text"
    placeholder="Enter Book Name"
    value={title}
    onChange={(e) => setTitle(e.target.value)}
  />

  <input
    type="number"
    placeholder="Enter Book Price"
    value={price}
    onChange={(e) => setPrice(e.target.value)}
  />

  <button onClick={addBook}>
    Add Book
  </button>
</div>
      <div className="book-list">
        {books.map((book) => (
          <div className="book-card" key={book.id}>
           {editId === book._id ? (
  <div>
    <input
      type="text"
      value={editTitle}
      onChange={(e) => setEditTitle(e.target.value)}
      placeholder="Enter new book name"
    />

<input
  type="number"
  value={editPrice}
  onChange={(e) => setEditPrice(e.target.value)}
  placeholder="Enter new price"
/>

<select
  value={editAvailability}
  onChange={(e) => setEditAvailability(e.target.value)}
>
  <option value="Available">Available</option>
  <option value="Out of Stock">Out of Stock</option>
</select>
    <button onClick={() => updateBook(book._id)}>
      Update
    </button>

    <button onClick={() => setEditId(null)}>
      Cancel
    </button>
  </div>
) : null} 
            <div className="book-cover">📚</div>
            <h3>{book.title}</h3>
            <p>Book Collection</p>
            <p>₹{book.price}</p>
            <button onClick={() => startEdit(book)}>
  Edit
</button>
            <button onClick={() => navigate('/view-book', { state: { book } })}>
  View Book
</button>
          </div>
        ))}
      </div>
    </div>
  )
}

export default Books