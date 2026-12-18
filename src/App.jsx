import './App.css'
import { BrowserRouter, Routes, Route } from 'react-router-dom'
import Home from './pages/Home'
import Books from './pages/Books'
import ViewBook from './pages/ViewBook'

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/"element={<Home/>}/>
        <Route path="/books" element={<Books/>}/>
        <Route path="/view-book" element={<ViewBook/>}/>
      </Routes>
    </BrowserRouter>
  )
}
export default App

