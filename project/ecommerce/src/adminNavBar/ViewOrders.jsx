import React, { useEffect, useState } from 'react';
import {
  Table, TableBody, TableCell, TableContainer,
  TableHead, TableRow, Paper, Typography, Box
} from '@mui/material';
import AdminNavBar from './AdminNavBar';
import axios from 'axios';

const ViewOrders = () => {
  const [orders, setOrders] = useState([]);

  useEffect(() => {
    fetchOrders();
  }, []);

  const fetchOrders = async () => {
    try {
      const res = await axios.get('http://localhost:3005/orders'); // admin endpoint
      if (res.data.success) {
        setOrders(res.data.orders);
      } else {
        setOrders([]);
      }
    } catch (err) {
      console.error('Error fetching orders:', err);
      setOrders([]);
    }
  };

  return (
    <div>
      <AdminNavBar />
      <Box sx={{ p: 3 }}>
        <Typography variant="h4" gutterBottom>
          All Orders
        </Typography>
        <TableContainer component={Paper}>
          <Table>
            <TableHead>
              <TableRow>
                <TableCell><strong>Order ID</strong></TableCell>
                <TableCell><strong>User</strong></TableCell>
                <TableCell><strong>Contact</strong></TableCell>
                <TableCell><strong>Products</strong></TableCell>
                <TableCell><strong>Total</strong></TableCell>
                <TableCell><strong>Status</strong></TableCell>
                <TableCell><strong>Date</strong></TableCell>
              </TableRow>
            </TableHead>
            <TableBody>
              {orders.map((order) => (
                <TableRow key={order._id}>
                  <TableCell>{order._id}</TableCell>
                  <TableCell>
                    {order.user?.name}
                    <br />
                    <small>{order.user?.email}</small>
                  </TableCell>
                  <TableCell>
                    {order.phone}
                    <br />
                    <small>{order.address}</small>
                  </TableCell>
                  <TableCell>
                    {order.items.map((item, idx) => (
                      <div key={idx}>
                        {item.title} (x{item.quantity}) – ₹{item.price}
                      </div>
                    ))}
                  </TableCell>
                  <TableCell>₹{order.total}</TableCell>
                  <TableCell>{order.status}</TableCell>
                  <TableCell>
                    {new Date(order.createdAt).toLocaleString()}
                  </TableCell>
                </TableRow>
              ))}
              {orders.length === 0 && (
                <TableRow>
                  <TableCell colSpan={7} align="center">
                    No orders found
                  </TableCell>
                </TableRow>
              )}
            </TableBody>
          </Table>
        </TableContainer>
      </Box>
    </div>
  );
};

export default ViewOrders;
