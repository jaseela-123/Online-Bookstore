import mongoose from 'mongoose'

const bookSchema = new mongoose.Schema({
  id: Number,
  title: String,
  price: Number,
  availability: String
})

const Book = mongoose.model('Book', bookSchema)

export default Book