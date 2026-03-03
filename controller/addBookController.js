const books = require("../models/booksModel");
require("dotenv").config();
const stripe =require("stripe")(process.env.stripeSK)

//add Book controlller
exports. AddBookCintroller=async(req,res)=>{
    console.log("inside addbook controller");

    // console.log(req.body);
    // console.log(req.files);

    //destructure the data from req.body
    const {tittle,author,noPages,imageURL,price,discountPrice,abstact,Publisher,language,isbn,Category} = req.body

    console.log(tittle,author,noPages,imageURL,price,discountPrice,abstact,Publisher,language,isbn,Category);

    //destructure the data from req.body
    const uploadImage = req.files;
    console.log(uploadImage);


    //logic for add book
    //to store multiple image in array
    var uploadImg = []
    req.files.map((item)=>{
        uploadImg.push(item.filename)
    })
    // console.log(req.files);
    console.log(uploadImg);
    
    //to get userMail from jwt middleware
    const userMail=req.payload

    try {
        const existingBook = await books.findOne({ tittle, userMail })
        console.log(existingBook);
        if (existingBook) {
            res.status(401).json(`You have alreaday Added this book !!!`)
        } else {
            const newBook = new books({
                tittle,author,noPages,imageURL,price,discountPrice,abstact,Publisher,language,isbn,Category,userMail,uploadImage:uploadImg
            })
            await newBook.save()
            res.status(200).json(newBook)
        }
        
    } catch (error) {
        res.status(500).json(error)
    }
    
    
    
    // res.status(200).json("add book request recived")
}

//get home books
exports.getHomeBookksController=async(req,res)=>{
    console.log("inside get home book controller");
    try {
        //sort({_id : -1}) - to get latest book first and limit(4) - to get only 4 book
        const homeBooks = await books.find().sort({_id : -1}).limit(4)   
        res.status(200).json(homeBooks)
    } catch (error) {
        res.status(500).json(error)
    }

}

//get all books only for logged user
exports.getAllBooksController=async(req,res)=>{
    console.log("inside get all book controller");
    const searchKey = req.query.search
    console.log(req.query.search);
    
    try {
        const allBooks = await books.find({tittle : {$regex : searchKey , $options:"i"}})  
        res.status(200).json(allBooks)
    } catch (error) {
        res.status(500).json(error)
    }   
}


//get only user not user's added all books
exports.getMyBooksController=async(req,res)=>{
    console.log("inside get all user added book controller");
    //to get userMail from jwt middleware
    const userMail=req.payload
    try {
        
        const myBooks = await books.find({userMail})  
        res.status(200).json(myBooks)

    } catch (error) {

        res.status(500).json(error)
        
    }

}   

//delete/remove
 exports.deleteBookController=async(req,res)=>{
    console.log("inside delete book controller");   
    //to get book id from req.params
    console.log(req.params);
    const {id}=req.params
    try {
        //find book by id and  delete
        const deleteBook=await books.findByIdAndDelete({_id:id})
            res.status(200).json("Book Deleted Successfully")
    } catch (error) {
        res.status(500).json(error)
    }   
}

//get bougthby books
exports.getBoughtBooksController=async(req,res)=>{
    console.log("inside get bought book controller");
    //to get userMail from jwt middleware 
    const userMail=req.payload
    try {
        const boughtBooks = await books.find({boughtby:userMail})  //boughtby - is the field in books model which store the userMail of the user who bought the book. int his way we can get the books which are bought by the user.
        res.status(200).json(boughtBooks)
    } catch (error) {
        res.status(500).json(error)
    }
}

// veiw book details
exports.viewBookDetailsController=async(req,res)=>{
    console.log("inside get view book details controller"); 
    //to get book id from req.params
    console.log(req.params);
    const {id}=req.params
    try {
        const bookDetails = await books.findById({_id:id})
        res.status(200).json(bookDetails)
    } catch (error) {
        res.status(500).json(error)
    }   
}




/////////////////////////////// admin ///////////////////////

//get all books only for logged user
exports.getAllAdminBooksController=async(req,res)=>{
    console.log("inside get all Admin book controller");
    const searchKey = req.query.search
    console.log(req.query.search);
    
    try {
        const allBooks = await books.find()  
        res.status(200).json(allBooks)
    } catch (error) {
        res.status(500).json(error)
    }   
}

//approved books controller
exports.approvedController=async(req,res)=>{
    console.log(" inside Approved Books Controller");

    //
    const {id}=req.params
    
    try {

        const updateBooks =await books.findByIdAndUpdate({_id:id},{status:"aproved"},{new:true})
        res.status(200).json(updateBooks)
        
    } catch (error) {
        res.status(500).json(error)
    }

}

//payment user
exports.makePaymentController =async(req,res)=>{
    console.log(("inside make payment controller"));

    const{_id,tittle,author,noPages,imageURL,price,discountPrice,abstact,Publisher,language,isbn,Category,userMail,uploadImage}=req.body
    const email=req.payload
    console.log(email);

    try {

        const upateBookDetails = await books.findByIdAndUpdate(_id,{status:"sold",boughtby:email},{new:true})

        const line_items= [{
            price_data:{
                currency:"usd",
                product_data:{
                    name:tittle,
                    description:`${author} | ${Publisher}`,

                    //image :uploadimages
                    metadata:{
                        tittle,author,noPages,imageURL,price,discountPrice,abstact,Publisher,language,isbn,Category,userMail,status:"sold",boughtby:email
                    }
                },
                unit_amount: Math.round(discountPrice * 100)
            },
            quantity: 1
        }
    ]

    const session =await stripe.checkout.sessions.create({
        payment_method_types:["card"],
        // success_url:"http://localhost:5173/payment-success",
        // cancel_url:"http://localhost:5173/payment-error",

        success_url:"https://book-store-fis57qr7p-athul-tks-projects.vercel.app/payment-success",
        cancel_url:"https://book-store-fis57qr7p-athul-tks-projects.vercel.app/payment-error",
        line_items,
        mode:"payment"
    })
    console.log("session",session);
    
    
    res.status(200).json({checkoutURL:session.url})
        
    } catch (error) {
        res.status(500).json(error)
    }
    
    

}