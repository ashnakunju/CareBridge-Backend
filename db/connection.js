const mongoose = require("mongoose")
const connectionString = process.env.DATABASE
mongoose.connect(connectionString).then(res=>{
    console.log("Mongoose Connected Successfully");
    
}).catch(err=>{
    console.log(`MongoDB connection failed due to : ${err}`);
    
})