import React, { useEffect, useState } from 'react';
import "./Home.css";
import { useContext } from 'react';
import { CartContext } from '../CartContext.jsx';

const Home = () => {
  const [products, setProducts] = useState([]);
  const { addToCart } = useContext(CartContext);
   
  
  useEffect(() => {
    fetch("https://fakestoreapi.com/products")
      .then(res => res.json())
      .then(data => setProducts(data));
  }, []);

  return (
    <div className="home">
      <h2>Products</h2>

       <div className='product-list'>
        {products.map((p) => (
        <div key={p.id}  className="product-card">
          <img src={p.image} alt={p.title} width="100" height="100" />
          <h3>{p.title}</h3>
          <p>Price: ${p.price}</p>
          <button onClick={() => addToCart(p)}>Add to Cart</button>
        </div>
      ))}
       </div>
    </div>
  );
};

export default Home;
