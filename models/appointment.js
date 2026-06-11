const { default: mongoose } = require('mongoose');
const mogoose=require('mongoose');

const appoinmentSchema=new mongoose.Schema({
  patientId:String,
  doctorId:String,
  date:String
});

module.exports=mongoose.model("appoinmentData",appoinmentSchema);