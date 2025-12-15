import './App.css'
import {BrowserRouter as Router, Route, Routes} from 'react-router-dom'
import ListProduct from './components/ListProduct.jsx'
import Product from './components/Product.jsx'
import Favorite from './components/Favorite.jsx'

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<ListProduct />} />
        <Route path="/product/:id" element={<Product />} />
        <Route path="/favorites" element={<Favorite />} />
        <Route path="*" element={<h1 className="text-2xl font-bold m-4">404 Not Found</h1>} />
      </Routes>
    </Router>
  )
}

export default App
