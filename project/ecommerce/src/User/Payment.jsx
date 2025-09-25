import React, { useEffect, useState } from 'react';
import {
  Container,
  Typography,
  TextField,
  Button,
  Paper,
  Box,
  Divider,
  List,
  ListItem,
  ListItemText,
} from '@mui/material';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';
import UserNavbar from './UserNavbar';

const Payment = () => {
  const [address, setAddress] = useState('');
  const [phone, setPhone] = useState('');
  const [upiId, setUpiId] = useState('');
  const [cart, setCart] = useState([]);
  const [userDetails, setUserDetails] = useState(null);
  const navigate = useNavigate();

  useEffect(() => {
    fetchUserAndCart();
  }, []);

  const fetchUserAndCart = async () => {
    try {
      // ✅ Fetch user details
      const userRes = await axios.get(`http://localhost:3005/viewsg`);
      setUserDetails(userRes.data);

      // ✅ Fetch cart items (same as CartPage)
      const cartRes = await axios.get(`http://localhost:3000/cart`);
      setCart(cartRes.data || []);
    } catch (err) {
      console.error('Error fetching user/cart:', err);
      setCart([]);
    }
  };

  // ✅ Calculate total based on CartPage structure
  const calculateTotal = () => {
    return cart.reduce((total, val) => {
      const price = val.price || 0;
      return total + price * (val.quantity || 1);
    }, 0);
  };

  const validateUpiId = (id) => /^[\w.-]+@[\w]+$/i.test(id);

  const placeOrder = async () => {
    try {
      const user = JSON.parse(localStorage.getItem('user'));
      const userId = user?.userId;
      const res = await axios.post(`http://localhost:3005/place-order/${userId}`, {
        address,
        phone,
        cart,
        total: calculateTotal(),
      });
      if (res.data.success) {
        alert('Order placed successfully!');
        navigate('/orders');
      } else {
        alert(res.data.message || 'Failed to place order');
      }
    } catch (err) {
      console.error('Error placing order:', err);
      alert('Something went wrong!');
    }
  };

  const handleUpiPayment = () => {
    if (!upiId) {
      alert('Please enter a UPI ID.');
      return;
    }
    if (!validateUpiId(upiId)) {
      alert('Please enter a valid UPI ID (e.g., xyz@upi).');
      return;
    }
    alert(`Payment of ₹${calculateTotal()} successful using UPI ID: ${upiId}`);
    placeOrder();
  };

  const handlePayOnDelivery = () => {
    if (!address || !phone) {
      alert('Please provide both address and phone number for "Pay on Delivery".');
      return;
    }
    alert(`Order placed successfully! Please pay ₹${calculateTotal()} on delivery.`);
    placeOrder();
  };

  return (
    <div>
      <UserNavbar />
      <Container maxWidth="md" sx={{ marginTop: 8 }}>
        <Paper elevation={3} sx={{ padding: 4 }}>
          <Typography variant="h5" gutterBottom>
            Payment Page
          </Typography>

          {/* show user details */}
          {userDetails && (
            <>
              <Typography variant="h6" gutterBottom>
                User Details
              </Typography>
              <List>
                <ListItem>
                  <ListItemText primary={`Name: ${userDetails.name || userDetails.username}`} />
                </ListItem>
                <ListItem>
                  <ListItemText primary={`Email: ${userDetails.email}`} />
                </ListItem>
              </List>
              <Divider sx={{ my: 2 }} />
            </>
          )}

          {/* address / phone inputs */}
          <TextField
            label="Delivery Address"
            variant="outlined"
            fullWidth
            margin="normal"
            value={address}
            onChange={(e) => setAddress(e.target.value)}
            required
          />
          <TextField
            label="Phone Number"
            type="tel"
            variant="outlined"
            fullWidth
            margin="normal"
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
            required
          />
          <TextField
            label="Enter UPI ID"
            variant="outlined"
            fullWidth
            margin="normal"
            value={upiId}
            onChange={(e) => setUpiId(e.target.value)}
          />

          <Divider sx={{ my: 3 }} />
          <Typography variant="h6" gutterBottom>
            Products
          </Typography>
          <List>
            {cart.map((val) => (
              <ListItem key={val._id}>
                <ListItemText
                  primary={`${val.title} (x${val.quantity || 1})`}
                  secondary={`₹${val.price} × ${val.quantity || 1} = ₹${val.price * (val.quantity || 1)}`}
                />
              </ListItem>
            ))}
          </List>

          <Divider sx={{ my: 2 }} />
          <Box
            display="flex"
            justifyContent="space-between"
            alignItems="center"
            gap={2}
            flexWrap="wrap"
          >
            <Typography variant="h6" sx={{ flexGrow: 1 }}>
              Grand Total: ₹{calculateTotal()}
            </Typography>
            <Button variant="contained" color="primary" size="large" onClick={handleUpiPayment}>
              Pay Now
            </Button>
            <Button variant="outlined" color="secondary" size="large" onClick={handlePayOnDelivery}>
              Pay on Delivery
            </Button>
          </Box>
        </Paper>
      </Container>
    </div>
  );
};

export default Payment;