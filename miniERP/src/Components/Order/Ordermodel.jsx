import React, { useState } from 'react';
import { useDispatch } from 'react-redux';
import { createOrder } from '../../Features/orderSlice';


const OrderModal = ({ product, close }) => {
  const dispatch = useDispatch();

  const [customerName, setCustomerName] = useState('');
  const [quantity, setQuantity] = useState(1);

  const handleSubmit = async (e) => {
    e.preventDefault();

    await dispatch(
      createOrder({
        customerName,
        products: [
          {
            product: product._id,
            quantity: Number(quantity)
          }
        ]
      })
    );

    close();
  };

  return (
    <div style={overlayStyle}>
      <div style={modalStyle}>
        <h3>Order {product.name}</h3>

        <form onSubmit={handleSubmit}>
          <input
            type="text"
            placeholder="Customer Name"
            value={customerName}
            onChange={(e) => setCustomerName(e.target.value)}
            required
          />

          <input
            type="number"
            min="1"
            max={product.stock}
            value={quantity}
            onChange={(e) => setQuantity(e.target.value)}
            required
          />

          <p>Total: ₹{product.price * quantity}</p>

          <button type="submit">Place Order</button>
          <button type="button" onClick={close}>
            Cancel
          </button>
        </form>
      </div>
    </div>
  );
};

const overlayStyle = {
  position: 'fixed',
  inset: 0,
  background: 'rgba(0,0,0,0.4)',
  display: 'flex',
  justifyContent: 'center',
  alignItems: 'center'
};

const modalStyle = {
  background: '#fff',
  padding: 20,
  borderRadius: 8,
  width: 300
};

export default OrderModal;
