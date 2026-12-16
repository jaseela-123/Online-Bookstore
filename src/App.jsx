import './App.css'
import { BrowserRouter, Routes, Route } from 'react-router-dom'
import Home from './pages/Home'
import Books from './pages/Books'

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/"element={<Home/>}/>
        <Route path="/books" element={<Books/>}/>
      </Routes>
    </BrowserRouter>
  )
}
export default App

