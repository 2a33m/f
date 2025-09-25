const mongoose = require('mongoose')

var schema=mongoose.Schema({
     image:String,
     price:Number,
   title:String,
   description:String,
})
var cartproducts=mongoose.model("cart",schema)
module.exports=cartproducts