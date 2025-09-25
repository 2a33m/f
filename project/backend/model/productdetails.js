const mongoose = require('mongoose')

var schema=mongoose.Schema({
 image:String,
 price:Number,
   title:String,
   description:String,

})
var productd=mongoose.model("productdetails",schema)
module.exports=productd