import React from 'react';
import { Link } from 'react-router-dom';
import { useSelector } from 'react-redux';

function Header() {
  const totalQuantity = useSelector((state) => state.cart.totalQuantity);

  return (
    <header style={{
      display: 'flex',
      justifyContent: 'space-between',
      padding: '1rem 2rem',
      backgroundColor: '#4CAF50',
      color: 'white',
    }}>
      <h2>🌿 PlantPal</h2>
      <nav>
        <Link to="/" style={{ color: 'white', marginRight: '20px' }}>Home</Link>
        <Link to="/products" style={{ color: 'white', marginRight: '20px' }}>Products</Link>
        <Link to="/cart" style={{ color: 'white' }}>
          Cart 🛒 <strong>({totalQuantity})</strong>
        </Link>
      </nav>
    </header>
  );
}

export default Header;
