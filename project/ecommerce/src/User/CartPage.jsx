import React, { useEffect, useState } from 'react'
import axios from 'axios'
import Grid from '@mui/material/Grid'
import Card from '@mui/material/Card'
import CardMedia from '@mui/material/CardMedia'
import CardContent from '@mui/material/CardContent'
import Typography from '@mui/material/Typography'
import CardActions from '@mui/material/CardActions'
import Button from '@mui/material/Button'
import UserNavbar from './UserNavbar'
import ShoppingBagSharpIcon from '@mui/icons-material/ShoppingBagSharp';
import { useNavigate } from 'react-router-dom'


const CartPage = () => {
  const [cartItems, setCartItems] = useState([])
const navigate = useNavigate();

  useEffect(() => {
    fetchCartItems();
  }, [])

  const fetchCartItems = async () => {
    try {
      const res = await axios.get('http://localhost:3000/cart')
      setCartItems(res.data);
    } catch (err) {
      console.error('Error fetching cart items:', err)
    }
  }

  const removeFromCart = async (id) => {
    try {
      await axios.delete("http://localhost:3000/remove/"+id)
      setCartItems(cartItems.filter(item => item._id !== _id))
    } catch (err) {
      console.error('Error removing item:', err)
    }
    window.location.reload()
  
  }

    const handleBuyNow = (product) => {
  if (product) {
    navigate('/py', { state: { product: product } });
  }
};

  return (
    <div>
      <UserNavbar />
      <Typography variant="h4" sx={{ mt: 4, mb: 2, textAlign: 'center' }}>
        Your Cart
      </Typography>
      <Grid container spacing={4} sx={{ p: 2 }}>
        {cartItems.length === 0 ? (
          <Typography variant="h6" sx={{ textAlign: 'center', width: '100%' }}>
            Your cart is empty.
          </Typography>
        ) : (
          cartItems.map((item) => (
            <Grid   key={item._id}>
               <Card key={item.id} sx={{ maxWidth: 345 }}>
     <img src={item.image}/>
      <CardContent sx={{ flexGrow: 1 }}>
        <Typography gutterBottom variant="h6" component="div" >
          {item.title}
        </Typography>
         <Typography gutterBottom variant="h5" component="div" color='error'>
          ₹ {item.price}
        </Typography>
         
        <Typography variant="body2" sx={{ color: 'text.secondary' }}>
          {item.description}
        </Typography>
      </CardContent>
      <CardActions sx={{ justifyContent: "space-between" }}>
                  <Button size="small" color="error" onClick={() => removeFromCart(item._id)}>
                    Remove
                  </Button>
                  <Button size="small"  startIcon={<ShoppingBagSharpIcon/>} onClick={() => handleBuyNow(item)} sx={{ marginLeft: "auto" }} color='success' >Buy now</Button>
                </CardActions>
              </Card>
            </Grid>
          ))
        )}
      </Grid>
    </div>
  );
};

export default CartPage;