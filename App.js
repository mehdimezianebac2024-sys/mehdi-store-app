import React, { useEffect, useState } from 'react';
import axios from 'axios';
import './App.css';

function App() {
  const [products, setProducts] = useState([]);

  useEffect(() => {
    // كنجيبو الداتا من الباكاند ديالنا
    axios.get('http://localhost:5000/api/products')
      .then(res => {
        setProducts(res.data);
      })
      .catch(err => console.log("Error:", err));
  }, []);

  return (
    <div className="App">
      <header style={{ background: '#232f3e', color: 'white', padding: '1rem' }}>
        <h1>Phone Store Mehdi 📱</h1>
      </header>

      <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'center', padding: '20px' }}>
        {products.map(product => (
          <div key={product._id} style={{ 
            border: '1px solid #ddd', 
            margin: '10px', 
            padding: '15px', 
            borderRadius: '10px',
            width: '250px',
            boxShadow: '0 4px 8px rgba(0,0,0,0.1)'
          }}>
            <img src={product.image} alt={product.name} style={{ width: '100%', borderRadius: '5px' }} />
            <h3>{product.name}</h3>
            <p style={{ color: '#b12704', fontWeight: 'bold' }}>{product.price} DH</p>
            <p>{product.description}</p>
            <button style={{ 
              background: '#febd69', 
              border: 'none', 
              padding: '10px', 
              width: '100%', 
              cursor: 'pointer',
              fontWeight: 'bold'
            }}>Add to Cart</button>
          </div>
        ))}
      </div>
    </div>
  );
}

export default App;