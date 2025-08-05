import React, { useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { addToCart } from '../redux/cartSlice';

const PLANTS = [
  { id: 1, name: 'Snake Plant', category: 'Indoor', price: 199, image: 'https://m.media-amazon.com/images/I/71vD-gNzZSL._AC_UL400_.jpg' },
  { id: 2, name: 'Aloe Vera', category: 'Succulent', price: 149, image: 'https://m.media-amazon.com/images/I/41NeTcMJGpL._AC_UL400_.jpg' },
  { id: 3, name: 'Peace Lily', category: 'Flowering', price: 299, image: 'https://m.media-amazon.com/images/I/81Z1G9gFAVL._AC_UL400_.jpg' },
  { id: 4, name: 'Money Plant', category: 'Indoor', price: 179, image: 'https://m.media-amazon.com/images/I/51Zq9rHkkML._AC_UL400_.jpg' },
  { id: 5, name: 'Jade Plant', category: 'Succulent', price: 159, image: 'https://m.media-amazon.com/images/I/71nBWOb-5XL._AC_UL400_.jpg' },
  { id: 6, name: 'Anthurium', category: 'Flowering', price: 349, image: 'https://m.media-amazon.com/images/I/51PaJWrO1FL._AC_UL400_.jpg' },
];

function ProductsPage() {
  const dispatch = useDispatch();
  const cartItems = useSelector(state => state.cart.items);

  const [clickedButtons, setClickedButtons] = useState([]);

  const handleAddToCart = (plant) => {
    dispatch(addToCart(plant));
    setClickedButtons(prev => [...prev, plant.id]);
  };

  const categories = ['Indoor', 'Succulent', 'Flowering'];

  return (
    <div style={{ padding: '2rem' }}>
      <h2>🪴 Our Houseplants</h2>

      {categories.map(cat => (
        <div key={cat}>
          <h3>{cat} Plants</h3>
          <div style={{
            display: 'flex',
            gap: '1rem',
            flexWrap: 'wrap',
            marginBottom: '2rem'
          }}>
            {PLANTS.filter(p => p.category === cat).map(plant => (
              <div key={plant.id} style={{
                border: '1px solid #ccc',
                borderRadius: '10px',
                width: '200px',
                padding: '1rem',
                textAlign: 'center',
              }}>
                <img src={plant.image} alt={plant.name} style={{ width: '100%', borderRadius: '8px' }} />
                <h4>{plant.name}</h4>
                <p>₹{plant.price}</p>
                <button
                  disabled={clickedButtons.includes(plant.id)}
                  onClick={() => handleAddToCart(plant)}
                  style={{
                    backgroundColor: clickedButtons.includes(plant.id) ? 'gray' : '#4CAF50',
                    color: 'white',
                    padding: '0.5rem 1rem',
                    border: 'none',
                    cursor: clickedButtons.includes(plant.id) ? 'not-allowed' : 'pointer'
                  }}
                >
                  {clickedButtons.includes(plant.id) ? 'Added' : 'Add to Cart'}
                </button>
              </div>
            ))}
          </div>
        </div>
      ))}
    </div>
  );
}

export default ProductsPage;
