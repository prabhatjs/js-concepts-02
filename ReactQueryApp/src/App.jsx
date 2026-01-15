import { Router, Route, Routes, Link } from 'react-router';
import Home from './components/Home';
import Products from './components/Products';
import Navbar from './components/Navbar';
import ProductDetail from './components/ProductDetail';
function App() {
  return (
    <div>
      {/* <nav>
        
        <Link to="/">Home</Link> |
        <Link to="/Products">Products</Link> |
      </nav> */}
      <Navbar/>
      <hr />
      {/* Defining Routes */}
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/Products" element={<Products />} />
        <Route path="/products/:productId" element={<ProductDetail/>} />
      </Routes>
    </div>
  
  )
}

export default App
