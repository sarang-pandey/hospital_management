const express=require("express");
const app=express();
const Add=require('./models/add');
const Users=require('./models/create');
const mongoose=require('mongoose');
const path=require('path');
const bcrypt=require("bcrypt");
const cookieParser=require('cookie-parser');
const jwt=require('jsonwebtoken');
const { log } = require("async");
const { long } = require("webidl-conversions");
const session=require('express-session');
const flash=require('connect-flash');
const doctor=require('./models/doctor');
const apoinment=require('./models/appointment');
const loginuser_apoinment=require('./models/loginuser_apoinment');
const PDFDocument = require("pdfkit");
const r=require('./loginusers');
const hos_cpp=require("child_process");
const loginuser=require('./models/loginuser');
const add = require("./models/add");

app.set("view engine","ejs")
app.use(session(
{
  resave:false,
  saveUninitialized:false,
  secret:"hii sarang"
}));

app.use(flash());

app.use(express.json());
app.use(express.urlencoded({extended:true}));
app.use(express.static(path.join(__dirname,"public")));
app.use(cookieParser());

mongoose.connect("mongodb://127.0.0.1:27017/HospitalData");

async function create(req,res,next)
{
  let us=await Users.findOne({UserName:"sarang pandey"});
  if(us)
  {
    next();
    return;
  }
  else{
      const hashp=await bcrypt.hash("sara123",10);
        let use=new Users({
        UserName:"sarang pandey",
        Password:hashp,
        Age:20,
        Mobile_no:9792007014
       });
       await use.save();
  }

  next();
};


app.get('/',(req,res)=>
{
  res.render("loginuser");
});

app.get('/create_u',(req,res)=>
{
  res.render("create_user");
});

app.post('/create_user',async(req,res)=>
{
  const {user_name,mobile_no,address}=req.body;
  if(user_name && mobile_no && address)
  {
    let user=new loginuser({
      user_name,
      mobile_no,
      address
    });
    await user.save();
    let hashdata=await bcrypt.hash(address,10);
    return res.cookie("login_user",hashdata,{
      httpOnly: true,
      maxAge:60*60*1000
    });
  }
  else{
    return res.redirect('/create_user');
  }
})

app.get('/loginuser_add',(req,res)=>
{
  res.render("loginuser_add");
})

app.post('/add-loginuser', async (req,res)=>
{
  let check=req.cookies.login_user;
 if(check)
 {
   let {pasent_name,address,mobile_no,gender,age,weight,state,distric,dob,amount}=req.body;
  let t=new Add({
    pasent_name,
    address,
    mobile_no,
    gender,
    age,
    weight,
    state,
    distric,
    dob,
    amount
  })
  await t.save();
  return res.redirect('/loginuser_add');
 }
 else{
  return res.redirect('/');
 }
})


app.get('/loginuser_apoinment',(req,res)=>
{
  res.render("loginuser_apoinment");
});

app.post('/add-loginuser_apoinment',async(req,res)=>{
  const {patient,doctor_name}=req.body;
  if(patient && doctor_name)
  {
    let patientid=await Add.findOne({pasent_name:patient});
    let doctorid=await doctor.findOne({name:doctor_name});
    if(!patientid || !doctorid)
    {
      return res.send("Patient Ya Doctor Data Not Fount");
    }
    let apoin=new loginuser_apoinment({
      patientId:patientid._id,
      doctorId:doctorid._id,
      date:doctorid.timing
    });
    await apoin.save();
    return res.redirect("/loginuser_apoinment");
  }
  else{
    res.send("somthing is rong");
  }
})

app.get('/loginuser_view_apoinment',async(req,res)=>
{
    let apoinmentdata=await loginuser_apoinment.find();
  res.render("loginuser_view_apoinment",{apoinmentdata});
})

app.get('/loginser_view_apoin',async(req,res)=>
{
  let apoin=await loginuser_apoinment.findOne({_id:req.params.id});
  let patientData=await Add.findOne({_id:apoin.patientId});
  let doctorData=await doctor.findOne({_id:apoin.doctorId});
  res.render("loginser_view_apoin",patientData);
})

app.get('/loginuser_delete_apoin/:id',async(req,res)=>
{
  let temp=await loginuser_apoinment.findOneAndDelete({_id:req.params.id});
  res.redirect("/loginuser_view_apoinment");
})

app.get('/admin_login',create,(req,res)=>
{
  let cook=req.cookies.user;
  if(cook)
  {
    return res.redirect("hospital");
  }
  else{
    return res.render("login-page");
  }
})



app.post('/login',async (req,res)=>
{
  let {UserName,Password}=req.body;
  try{
    let chek=await Users.findOne({UserName});
  if(!chek)
  {
    alert("something is rong");
    return res.redirect("/");
  }
  const match=await bcrypt.compare(Password,chek.Password);
  if(match)
  {
    res.cookie("user",chek.UserName,{
      httpOnly: true,
      maxAge:60*60*1000
    });
    return res.redirect("hospital");
  }else{
    return res.redirect("/");
  }
  }catch(err){
    console.log(err);
    return res.send("Error");
  }
});

function authmiddleware(req,res,next)
{
  if(req.cookies.user){
    next();
  }
  else{
    return res.redirect("/");
  }
}

app.get('/hospital',authmiddleware,(req,res)=>
{
  res.render("hospital");
})

app.get('/doctor',authmiddleware,(req,res)=>
{
  res.render("doctor");
});

app.post('/add_doctor',async(req,res)=>
{
  const {name,specialization,timing}=req.body;
  if(name && specialization && timing)
  {
    let d=new doctor({
    name,
    specialization,
    timing
  });
  await d.save();
  res.render("hospital");
  }
  else{
    res.render("doctor");
  }
});

app.get('/delete_doc/:id',authmiddleware,async(req,res)=>
{
  let deletedoc=await doctor.findOneAndDelete({_id:req.params.id});
  res.redirect("/view_doctor");
})

app.get('/view_doctor',authmiddleware,async(req,res)=>
{
  let doc=await doctor.find();
  res.render("doctor_view",{doctor_data:doc});
})

app.get('/apoinment',authmiddleware,(req,res)=>
{
  res.render("apoinment");
})

app.post('/add-apoinment',async(req,res)=>
{
  const {patient,doctor_name}=req.body;
  if(patient && doctor_name)
  {
    let patientid=await Add.findOne({pasent_name:patient});
    let doctorid=await doctor.findOne({name:doctor_name});
    if(!patientid || !doctorid)
    {
      return res.send("Patient Ya Doctor Data Not Fount");
    }
    let apoin=new apoinment({
      patientId:patientid._id,
      doctorId:doctorid._id,
      date:doctorid.timing
    });
    await apoin.save();
    return res.redirect("/apoinment");
  }
  else{
    res.send("somthing is rong");
  }
})

app.get('/view_apoinment',authmiddleware,async(req,res)=>
{
  let apoinmentdata=await apoinment.find();
  res.render("view_apoinment",{apoinmentdata});
});

app.get('/view_apoin/:id',async(req,res)=>
{
  let apoin=await apoinment.findOne({_id:req.params.id});
  let patientData=await Add.findOne({_id:apoin.patientId});
  let doctorData=await doctor.findOne({_id:apoin.doctorId});
  res.render("view_apoin",{patientData,doctorData});
});

app.get('/delete_apoin/:id',authmiddleware,async(req,res)=>
{
  let del=await apoinment.findOneAndDelete({_id:req.params.id});
  res.redirect("/view_apoinment");
})

app.get('/logout',authmiddleware,(req,res)=>
{
  res.clearCookie("user",{
    path:'/'
  });
  return res.redirect("/");
})

app.get('/add-pasent',authmiddleware,(req,res)=>
{
  res.render("add");
});


app.post('/add', async (req,res)=>
{
  let {pasent_name,address,mobile_no,gender,age,weight,state,distric,dob,amount}=req.body;
  let t=new Add({
    pasent_name,
    address,
    mobile_no,
    gender,
    age,
    weight,
    state,
    distric,
    dob,
    amount
  })
  await t.save();
  res.redirect('/add-pasent');
})


app.get('/view-all-pasent',authmiddleware,authmiddleware,async(req,res)=>
{
  let s=await Add.find();
  res.render("view-all-pasent",{hosdata:s});
})

app.get('/view-more/:id',authmiddleware,async(req,res)=>
{
  let alldata=await Add.findOne({_id:req.params.id});
  res.render("view-more",{alldata});

})

app.get('/downlod/:id',async(req,res)=>
{
    const doc = new PDFDocument();
    
    const billData=await Add.findOne({_id:req.params.id});

    res.setHeader("Content-Type", "application/pdf");
    res.setHeader("Content-Disposition", "attachment; filename=bill.pdf");

    doc.pipe(res);
    
    // 🎨 PDF Content
    doc.fontSize(20).text("Hospital Bill", { align: "center" });
    doc.moveDown();

    doc.fontSize(12).text(`Patient Name: ${billData.pasent_name}`);
    doc.text(`Address: ${billData.address}`);
    doc.text(`Mobile_no: ${billData. mobile_no}`);
    doc.text(`Gender: ${billData.gender}`);
    doc.text(`Age: ${billData.age}`);
    doc.text(`State: ${billData.state}`);
    doc.text(`Distric: ${billData.distric}`);
    doc.text(`Date: ${billData.date}`);
    doc.moveDown();

    doc.text(`Total Amount: ${billData.amount}`, {
        bold: true
    });

    doc.moveDown();
    doc.text("Thank you for visiting!", { align: "center" });

    doc.end();
})

app.get('/delete/:id', authmiddleware,async (req,res)=> {
  let user=await Add.findOneAndDelete({_id:req.params.id});
  res.redirect("/view-all-pasent");
})

app.get('/edit-p/:id',authmiddleware,async(req,res)=>
{
  let alldata=await Add.findOne({_id:req.params.id});
  if(alldata)
  {
    res.render("update-p",{alldata});
  }
  else{
    res.redirect("view-all-pasent");
  }
})

app.get('/remove-pasent',(req,res)=>
{
  res.render("remove");
})

app.post('/remove',async (req,res)=>
{
  let {pname,paddress,mobileno}=req.body;
  let remove=await Add.findOne({pasent_name:pname,address:paddress,mobile_no:mobileno});
  if(remove)
  {
    let pasent=await Add.findOneAndDelete({_id:id});
    res.redirect('/hospital');
  }
  else{
    res.redirect("remove-pasent");
  }
})

app.get('/update-pasent', authmiddleware,async (req,res)=>{
  res.render("for-update");
})
app.post('/update-p',async (req,res)=>
{
  let {pname,paddress,mobileno}=req.body;
  let alldata=await Add.findOne({pasent_name:pname,address:paddress,mobile_no:mobileno});
  if(alldata)
  {
    res.render("update-p",{alldata});
  }
  else{
    res.redirect("update-pasent");
  }
})

app.post('/update/:id',async (req,res)=>
{
  let {pasent_name,address,mobile_no,gender,age,weight,state,distric,dob}=req.body;
  let update=await Add.findOneAndUpdate({_id:req.params.id},{pasent_name,address,mobile_no,gender,age,weight,state,distric,dob});
  res.redirect("/hospital");
});


app.get('/search-pasent',authmiddleware,(req,res)=>
{
  res.render("search-pasent");
})

app.post('/search',async(req,res)=>
{
  let {pname,paddress,mobileno}=req.body;
  let alldata=await Add.findOne({pasent_name:pname,address:paddress,mobile_no:mobileno} );
  if(alldata)
  {
    res.render("search",{alldata});
  }
  else{
    res.redirect("search-pasent");
  }
})

app.get('/payment-page',authmiddleware,(req,res)=>
{
  res.render("payment-page");
});

app.post('/payment',async (req,res)=>
{
  let {pname,paddress,mobile_no,amount}=req.body;
    let find_pasent=await Add.findOne({pasent_name:pname,address:paddress,mobile_no});
    let am=find_pasent.amount;
      let str=`${amount}+${am}`;
      let final_amount=eval(str);
      let pay_pasent=await Add.findOneAndUpdate({pasent_name:pname,address:paddress,mobile_no},{amount:final_amount});
      if(find_pasent)
     {
      res.redirect("hospital");    
     }
     else{
       res.redirect("payment-page");
      }
  
})

app.get('/view-medicine',authmiddleware,(req,res)=>
{
  res.render("view-medicine");
})
app.listen(3000);