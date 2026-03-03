const express =require("express")
const { registerController, loginController, updateUserProfileController, updateAdminProfileController, getAllUsersController, googleLodinController } = require("./controller/userController")
const { AddBookCintroller, getHomeBookksController, getAllBooksController,  getMyBooksController, deleteBookController, getBoughtBooksController, viewBookDetailsController, approvedController, makePaymentController, getAllAdminBooksController } = require("./controller/addBookController")
const jwtMiddleware = require("./middlewares/jwtMiddleWare")
const multerConfig = require("./middlewares/imageMulterMiddleware")
const AdminjwtMiddleware = require("./middlewares/AdminJWTMiddleware")
const router=express.Router()


//register
router.post("/register",registerController)

//Login
router.post("/login",loginController)

//Google login
router.post("/google-login",googleLodinController)

//add book 
//jwtMiddleware - to verify token
//multerConfig - to upload image
router.post("/add-book",jwtMiddleware, multerConfig.array("uploadImage",3), AddBookCintroller)

//get home books
router.get("/home-books", getHomeBookksController)

//get all books
router.get("/all-books",jwtMiddleware, getAllBooksController)

//get user added books
router.get("/user-books",jwtMiddleware, getMyBooksController)

//delete user added book
router.delete("/delete-book/:id",jwtMiddleware, deleteBookController)

//get bougth books
router.get("/bought-books",jwtMiddleware, getBoughtBooksController)

//view book details
router.get("/view-book/:id",jwtMiddleware, viewBookDetailsController)

//update user profile
router.put("/update-profile",jwtMiddleware, multerConfig.single("profileImage"),updateUserProfileController)


/////////////////////////////////// admin ////////////////////////////

//all-books admin
router.get("/admin-allbooks",AdminjwtMiddleware,getAllAdminBooksController)

//approved books
router.put("/admin-updatebook/:id",AdminjwtMiddleware,approvedController)

//update admin profile
router.put("/admin-updateprofile",AdminjwtMiddleware,multerConfig.single("profileImage"),updateAdminProfileController)

//get all usera
router.get("/admin-allusers",AdminjwtMiddleware,getAllUsersController)

//payment
router.post("/make-payment",jwtMiddleware,makePaymentController)

//export router
module.exports =router


///MVC Architecture