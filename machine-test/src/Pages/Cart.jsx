import React, { useContext } from "react";
import { CartContext } from "../CartContext.jsx";
import "./Cart.css";

const Cart = () => {
  const { cart, removeFromCart } = useContext(CartContext);

  
  const total = cart.reduce((sum, item) => sum + item.price, 0);

  return (
    <div className="cart">
      <h2>Your Cart</h2>
      {cart.length === 0 ? <p className="empty">Cart is empty !</p> : null}

      {cart.map((item) => (
        <div className="cart-card" key={item.id}>
          <table>
            <tr>
              <th>PRODUCT</th>
              <th>ITEM</th>
              <th>PRICE 💸</th>
            </tr>
            <tr>
              <td><img src={item.image} alt={item.title} width="50" /></td>
              <td><span>{item.title} </span></td>
              <td><p>${item.price}</p></td>
              <td><button onClick={() => removeFromCart(item.id)}>Remove</button></td>
            </tr>
          </table>

        </div>
      ))}

      <h3 className="total">Total: ${total.toFixed(2)}</h3>
    </div>
  );
};

export default Cart;
