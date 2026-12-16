import cors from 'cors'
import express from 'express'
import mongoose from 'mongoose'
import dotenv from 'dotenv'
import Book from './models/Book.js'

dotenv.config()

const app = express()
app.use(cors())
app.use(express.json())

const PORT = 5000
const initialBooks = [
  { id: 1, title: "The Power of Reading", price: 299 },
  { id: 2, title: "Atomic Habits", price: 399 },
  { id: 3, title: "Rich Dad Poor Dad", price: 350 },
  { id: 4, title: "The Alchemist", price: 250 },
  { id: 5, title: "Think and Grow Rich", price: 299 },
  { id: 6, title: "Wings of Fire", price: 275 }
]
mongoose.connect(process.env.MONGO_URI)
  .then(async () => {
    console.log('MongoDB Connected Successfully')
    console.log('Database Name:',mongoose.connection.name)

    const count = await Book.countDocuments()

    if (count === 0) {
      await Book.insertMany(initialBooks)
      console.log('Six books added to MongoDB')
    }
 
})
  .catch((error) => console.log('MongoDB Connection Error:', error))

app.get('/', (req, res) => {
  res.send('Online Bookstore Backend is running')
})

app.get('/api/books', async (req, res) => {
  try {
    const books = await Book.find()
    console.log(books)
    res.json(books)
  } catch (error) {
    res.status(500).json({ message: error.message })
  }
})
app.post('/api/books', async (req, res) => {
  try {
    const newBook = new Book({
      id: Date.now(),
      title: req.body.title,
      price: req.body.price
    })
app.put('/api/books/:id', async (req, res) => {
  try {
    const updatedBook = await Book.findByIdAndUpdate(
      req.params.id,
      {
        title: req.body.title
      },
      { new: true }
    )

    if (!updatedBook) {
      return res.status(404).json({ message: 'Book not found' })
    }

    res.json(updatedBook)
  } catch (error) {
    res.status(500).json({ message: error.message })
  }
})
app.post('/api/books', async (req, res) => {
  try {
    const newBook = new Book({
      id: Date.now(),
      title: req.body.title,
      price: req.body.price
    })
    const savedBook = await newBook.save()
    res.status(201).json(savedBook)
  } catch (error) {
    res.status(500).json({ message: error.message })
  }
})
app.listen(PORT, () => {
  console.log('Server running on port ${PORT}')
})
app.put('/api/books/:id', async (req, res) => {
  try {
    const updatedBook = await Book.findByIdAndUpdate(
      req.params.id,
      {
        title: req.body.title,
        price: req.body.price,
        availability: req.body.availability
      },
      { new: true }
    )

    if (!updatedBook) {
      return res.status(404).json({ message: 'Book not found' })
    }

    res.json(updatedBook)
  } catch (error) {
    res.status(500).json({ message: error.message })
  }
})
    const savedBook = await newBook.save()
    res.status(201).json(savedBook)
 } catch (error) {
    res.status(500).json({ message: error.message })
  }
})
app.listen(PORT, () => {
  console.log('Server running on port ${PORT}')
})
