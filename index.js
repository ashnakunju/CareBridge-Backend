//7.import dotenv
require("dotenv").config() //loads .env file contents into process.env by default

//1.import express
const express = require("express")

// 5.import cors
const cors = require("cors")

//8.import routes
const router = require("./router")

//11.import connection file
require("./db/connection")

//2.create server
const patientcareServer = express()

//6.tell server to use cors
patientcareServer.use(cors())

//10.parse request // middleware
patientcareServer.use(express.json())

//9.tell server to use routes
patientcareServer.use(router)

// bookstoreServer.use("/imguploads", express.static("./imguploads"))

//3.create port
const PORT =3000

//4.tell server to listen
patientcareServer.listen(PORT,()=>{
    console.log(`Patient Care server started running successfully : ${PORT}, waiting for client request`);
    
})

patientcareServer.get("/",(req,res)=>{
    res.status(200).send(`Patient Care server started running successfully`)
})

// patientcareServer.post("/",(req,res)=>{
//     res.status(200).send(`Post successfully`)
// })