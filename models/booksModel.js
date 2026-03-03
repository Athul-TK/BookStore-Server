const mongoose =require("mongoose");

const bookSchema = new mongoose.Schema({
    tittle:{
        type:String,
        required:true
    },
    author:{
        type:String,
        required:true
    },
    noPages:{
        type:Number,
        required:true
    },
    imageURL:{
        type:String,
        required:true
    },
    price:{
        type:Number,
        required:true
    },
    discountPrice:{
        type:Number,
        required:true
    },
    abstact:{
        type:String,
        required:true
    },
    Publisher:{
        type:String,
        required:true
    },
    language:{
        type:String,
        required:true
    },
    isbn:{
        type:String,
        required:true
    },
    Category:{
        type:String,
        required:true
    },
    uploadImage:{
        type:Array,
        required:true
    },
    userMail:{
        type:String,
        required:true
    },
    status:{
        type:String,
        default:"pending"
    },
    boughtby:{
        type:String,
        default:""
    }
})


const books=mongoose.model("books",bookSchema)

module.exports=books

