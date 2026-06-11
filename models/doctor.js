const { default: mongoose } = require('mongoose');
const mongoos=require('mongoose');

const doctorschema=new mongoose.Schema({
  name:String,
  specialization:String,
  timing:String
});

module.exports=mongoose.model("doctor",doctorschema);