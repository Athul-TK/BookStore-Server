/////////////////////////////////////// import all require files \\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\


//1. import express
const express= require("express")

// import router
const router= require("./router")

//7.
require("dotenv").config()

//5. import cors
const cors =require("cors")

//connection file import
require('./connection')


//2. to create server
const BookStoreServer =express()

//6.tell server to use cors
BookStoreServer.use(cors())

//8. perce data - middile ware
BookStoreServer.use(express.json())

//tell server to use router
BookStoreServer.use(router)

//to serve static files like images from imagesUploads folder to client we use express.static() method and give the path of folder where we store images
BookStoreServer.use("/uploadImages",express.static("./imageUploads"))

//3.port
const PORT = 3000

//4,tell server to listen
BookStoreServer.listen(PORT,()=>{
    console.log(`BookStore server started at PORT ${PORT}, and waiting for client request`);
    
})
BookStoreServer.get("/",(req,res)=>{
    res.status(200).send(`BookStore server started and waiting for client request`);
    
})


BookStoreServer.post("/",(req,res)=>{
    res.status(200).send(`this post`);
    
})