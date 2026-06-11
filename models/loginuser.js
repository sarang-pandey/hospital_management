const mongoose=require("mongoose");

let loginuser_schema=new mongoose.Schema({
  user_name:String,
  mobile_no:String,
  address:String,
});

module.exports=mongoose.model("loginuser_data",loginuser_schema);