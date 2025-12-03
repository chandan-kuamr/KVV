import mongoose from "mongoose";


const ConnectToDb =  async() => {
    await mongoose.connect("mongodb://127.0.0.1/kvv")
    console.log("connection is succesfull")


try{




}

catch(error){
 console.log("connection is  failed");  
}

  
}

export default ConnectToDb