const mongoose=require('mongoose');

const mongoSchema=new mongoose.Schema({
  pasent_name:String,
  address:String,
  mobile_no:String,
  gender:String,
  age:String,
  state:String,
  distric:String,
  amount:Number,
  date:{type:Date,default:Date.now()}
})

module.exports=mongoose.model("pasent",mongoSchema);