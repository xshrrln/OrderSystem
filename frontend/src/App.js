import React, { useState, useEffect } from 'react';
import axios from 'axios';
import UserForm from './UserForm';
import UserTable from './UserTable';
import ProductForm from './ProductForm';
import ProductTable from './ProductTable';
import OrderForm from './OrderForm';
import OrderTable from './OrderTable';
import PDFGenerator from './PDFGenerator';
import './App.css';

function App() {
  const [users, setUsers] = useState([]);
  const [products, setProducts] = useState([]);
  const [orders, setOrders] = useState([]);

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    try {
      const [usersRes, productsRes, ordersRes] = await Promise.all([
        axios.get('http://localhost:5000/api/users'),
        axios.get('http://localhost:5000/api/products'),
        axios.get('http://localhost:5000/api/orders'),
      ]);
      setUsers(usersRes.data);
      setProducts(productsRes.data);
      setOrders(ordersRes.data);
    } catch (error) {
      console.error('Error fetching data:', error);
    }
  };

  const handleUserAdded = (newUser) => {
    setUsers([...users, newUser]);
  };

  const handleProductAdded = (newProduct) => {
    setProducts([...products, newProduct]);
  };

  const handleOrderAdded = (newOrder) => {
    setOrders([...orders, newOrder]);
  };

  return (
    <div className="App">
      <div className="header">
        <h1>Order Management System</h1>
        <PDFGenerator />
      </div>
      <div className="container">
        <div className="section">
          <UserForm onUserAdded={handleUserAdded} />
          <UserTable users={users} />
        </div>
        <div className="section">
          <ProductForm onProductAdded={handleProductAdded} />
          <ProductTable products={products} />
        </div>
        <div className="section">
          <OrderForm onOrderAdded={handleOrderAdded} />
          <OrderTable orders={orders} />
        </div>
      </div>
    </div>
  );
}

export default App;
