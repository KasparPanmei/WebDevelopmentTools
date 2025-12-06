import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Home from './pages/Home'
// import ProductList from './pages/ProductList';
// import ProductDetail from './pages/ProductDetail';
// import Cart from './pages/Cart';
// import Login from './pages/Login';
// import Register from './pages/Register';

function App() {
  return (
    <Router>
      {/* Navbar goes here */}
      <Routes>
        <Route path="/" element={<Home />} />
        {/* <Route path="/products" element={<ProductList />} />
        <Route path="/product/:id" element={<ProductDetail />} />
        <Route path="/cart" element={<Cart />} />
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} /> */}
      </Routes>
    </Router>
  );
}

export default App;
