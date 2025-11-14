import React from 'react';

const OrderTable = ({ orders }) => {
  return (
    <div>
      <h3 className="orders-heading">Orders</h3>
      <div className="table-container">
        <table className="order-table" border="0">
          <thead>
            <tr>
              <th>Order ID</th>
              <th>Status</th>
              <th>Product</th>
              <th>User</th>
              <th>Date</th>
            </tr>
          </thead>
          <tbody>
            {orders.map((order, index) => (
              <tr key={order._id}>
                <td>ORD{order.orderId.toString().padStart(3, '0')}</td>
                <td>{order.status}</td>
                <td>{order.product ? order.product.name : 'N/A'}</td>
                <td>{order.user ? order.user.name : 'N/A'}</td>
                <td>{new Date(order.orderedDate).toLocaleDateString()}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default OrderTable;
