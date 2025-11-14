import React, { useState, useEffect } from 'react';
import axios from 'axios';

const OrderForm = ({ onOrderAdded }) => {
  const [status, setStatus] = useState('Pending');
  const [nextOrderId, setNextOrderId] = useState(1);
  const [error, setError] = useState('');

  useEffect(() => {
    // Fetch the next order ID
    const fetchNextOrderId = async () => {
      try {
        const response = await axios.get('http://localhost:5000/api/orders');
        const orders = response.data;
        const lastOrder = orders.sort((a, b) => b.orderId - a.orderId)[0];
        setNextOrderId(lastOrder ? lastOrder.orderId + 1 : 1);
      } catch (error) {
        console.error('Error fetching orders:', error);
      }
    };
    fetchNextOrderId();
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    try {
      const response = await axios.post('http://localhost:5000/api/orders', { status });
      onOrderAdded(response.data);
      // Update the next order ID after successful addition
      setNextOrderId(prevId => prevId + 1);
    } catch (error) {
      setError(error.response?.data?.message || 'Error adding order');
      console.error('Error adding order:', error);
    }
  };

  return (
    <form onSubmit={handleSubmit}>
      <h3>Add Order</h3>
      <input
        type="text"
        value={`ORD${nextOrderId.toString().padStart(3, '0')}`}
        readOnly
        style={{
          padding: '10px',
          border: '1px solid #ddd',
          borderRadius: '5px',
          backgroundColor: '#f9f9f9',
          color: '#666',
          fontSize: '1em',

        }}
      />
      <select value={status} onChange={(e) => setStatus(e.target.value)} style={{
        width: '100%',
        padding: '10px',
        border: '1px solid #ddd',
        borderRadius: '5px',
        fontSize: '1em'
      }}>
        <option value="Pending">Pending</option>
        <option value="Shipped">Shipped</option>
      </select>
      <button type="submit">Add Order</button>
      {error && <p style={{ color: 'red', marginTop: '10px' }}>{error}</p>}
    </form>
  );
};

export default OrderForm;
