import React from 'react';
import { useNavigate } from 'react-router-dom';

function LandingPage() {
  const navigate = useNavigate();

  return (
    <div style={{
      backgroundImage: 'url(https://images.unsplash.com/photo-1501004318641-b39e6451bec6)',
      backgroundSize: 'cover',
      height: '100vh',
      color: 'white',
      textAlign: 'center',
      paddingTop: '10rem'
    }}>
      <h1>🌿 PlantPal</h1>
      <p>Bringing green joy to your home one leaf at a time.</p>
      <button 
        style={{ padding: '10px 20px', fontSize: '18px', cursor: 'pointer' }}
        onClick={() => navigate('/products')}
      >
        Get Started
      </button>
    </div>
  );
}

export default LandingPage;
