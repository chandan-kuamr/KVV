 import express from 'express'
import ConnectToDb from './ConnectToDb.js';
import mongoose from 'mongoose';
import bodyParser from 'body-parser';
import cors from 'cors'



 let UserSchema=mongoose.Schema({
       "name": String,
        "mobileNumber": Number,
        "businessCategory":String,
        "chapter":String,
       "refferedBy":String,
        "password":  String,
        "confirmPassword":  String
    
    });

  



 let UserModel=new mongoose.model('user',UserSchema)


 ConnectToDb();
let app=express();
app.use(cors());
app.use(bodyParser.json())





//  app.get('/',( req,res)=>{
//     res.send("resopnse from the backend")

//  })

 app.post('/userRegister', async( req,res)=>{
     console.log("printing the user body",req.body)

   let  data =UserModel(req.body)
   let  result =await  data.save()
    res.json({"message":"User created succesfull","result":result})


 })

//  app.post('/userLogin',async(req,res)=>{
//     const{mobileNumber,password}=req.body;

//     try{
//         let user=await UserModel.findOne({mobileNumber,password});
//         if (user){
//             res.status(200).json({"message":"Login Successfull",user});
//         }
//         else{
//             res.status(404).json({"message":"User not found or invalid credentials"})
//         }
//     }

//     catch(error){
//      console.error(error)
//      res.json({"message":"Server error"})
//     }
// })


app.post('/userLogin', (req, res) => {
  const { mobileNumber, password } = req.body;

  UserModel.findOne({ mobileNumber, password })
    .then(user => {
      if (user) {
        res.status(200).json({ message: "Login Successfull", user });
      } else {
        res.status(404).json({ message: "User not found or invalid credentials" });
      }
    })
    .catch(err => {
      console.error(err);
      res.status(500).json({ message: "Server error" });
    });
});






app.listen(4000,()=>{
console.log("server started")

})


