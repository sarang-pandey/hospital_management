


const mongoose=require('mongoose');


let UsersSchema=new mongoose.Schema({
  UserName:String,
  Password:String,
  Age:Number,
  Mobile_no:Number
})

module.exports=mongoose.model("Users",UsersSchema);




// const user=createuser.model("user",UsersSchema);

// let a=async()=>
// {
//   let c=await user.create(
// {
  //   UserName:"sarang pandey",
//   Password:"sara123",
//   Age:21,
//   Mobile_no:9792007014
// });
// // console.log(c);
// }
// a();


// let createuser=mongoose.createConnection("mongodb://127.0.0.1:27017/creteteduser");