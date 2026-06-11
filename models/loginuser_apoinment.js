const mongoose=require("mongoose");

const userSchema=new mongoose.Schema({
  patientId:String,
  doctorId:String,
  date:String
})

module.exports=mongoose.model("userApoinment",userSchema);
