const users = require("../models/usersModel");
const jwt = require('jsonwebtoken');

//register cotroller
exports.registerController = async (req, res) => {
    console.log("inside register router");

    const { username, email, password } = req.body

    console.log(username, email, password);

    //logic for register

    try {
        //check the users is already existing
        const existingUser = await users.findOne({ email: email })
        console.log(existingUser);

        //check 

        //if exist user do this condition
        if (existingUser) {
            res.status(401).json(`User is Alreaday Existing,Pleace Login !!!`)
        }
        //not exist user do this condition
        else {
            // create instead for store new user data
            const newUser = new users({
                //left and right same name like username:username we can write usrename
                username: username,
                email,
                password
            })
            //to save new user data use .save() method . "save() is mongoDB method"
            await newUser.save()
            res.status(200).json(newUser)
        }

    } catch (error) {
        res.status(500).json(error)
    }

}


//login cotroller
exports.loginController = async (req, res) => {
    console.log("inside login router");

    const { email, password } = req.body

    console.log(email, password);
    //logic for login
    try {
        //check the users is already existing
        const existingUser = await users.findOne({ email })
        console.log(existingUser);
        //if exist user do this condition
        if (existingUser) {
            if (existingUser.password == password) {
                console.log("Login Success");

                const token = jwt.sign({ userMail: existingUser.email, role: existingUser.role }, process.env.jwtSecretKey)
                console.log(token);
                //send existingUser and token  to frontend
                res.status(200).json({ existingUser, token })
            }
            else {
                res.status(401).json("Invalid Credentials...")
            }
        }
        //not exist user do this condition
        else {
            res.status(401).json('User Not Found ? First Register !!!')
        }
    } catch (error) {
        res.status(500).json(error);


    }

}

//user  user profile controller
exports.updateUserProfileController = async (req, res) => {
    console.log("inside update user profile controller");
    const { username, password, bio, profileImage } = req.body
    const userMail = req.payload
    //to get userMail from jwt middleware we use req.payload because in jwt middleware we send userMail to next controller by req.payload = jwtResponce.userMail
    const profileImg = req.file ? req.file.filename : profileImage
    console.log(username, password, bio, profileImage, userMail);
    try {
        //to update user profile we use findOneAndUpdate() method and give three parameter first is condition {email:userMail} - to find user by email and second is data {username,password,bio,profileImg} - to update user data and third is {new:true} - to get updated data
        const updateUser = await users.findOneAndUpdate({ email: userMail }, { username, password, bio, profileImg }, { new: true })
        //to save updated user data use .save() method . "save() is mongoDB method"
        await updateUser.save()
        res.status(200).json(updateUser)
    } catch (error) {
        res.status(500).json(error)
    }
}


//update admin profie controller
exports.updateAdminProfileController = async (req, res) => {
    console.log("inside update Admin profile controller");
    const { username, password, profileImage } = req.body
    const userMail = req.payload
    //to get userMail from jwt middleware we use req.payload because in jwt middleware we send userMail to next controller by req.payload = jwtResponce.userMail
    const profileImg = req.file ? req.file.filename : profileImage
    console.log(username, password, profileImage, userMail);
    try {
        //to update user profile we use findOneAndUpdate() method and give three parameter first is condition {email:userMail} - to find user by email and second is data {username,password,bio,profileImg} - to update user data and third is {new:true} - to get updated data
        const updateAdmin = await users.findOneAndUpdate({ email: userMail }, { username, password, profileImg }, { new: true })
        //to save updated user data use .save() method . "save() is mongoDB method"

        res.status(200).json(updateAdmin)
    } catch (error) {
        res.status(500).json(error)
    }
}


//get all users details into admin page 
exports.getAllUsersController = async (req, res) => {
    console.log("inside get all users controller");
    const userMail = req.payload // admin@bookstore.com
    try {
        const allusers = await users.find({ email: { $ne: userMail } })

        res.status(200).json(allusers)

    } catch (error) {
        res.status(500).json(error)
    }

}

//google login controller

exports.googleLodinController = async (req, res) => {
    console.log("inside google login controller");

    const { username, email, password, profileImg } = req.body
    console.log(username, email, password, profileImg);

    try {
        const existinguser = await users.findOne({ email })

        if (existinguser) {
            const token = jwt.sign({ userMail: existinguser.email, role: existinguser.role }, process.env.jwtSecretKey)
            console.log(token);
            //send existingUser and token  to frontend
            res.status(200).json({ user:existinguser, token })

        } else {
            // create instead for store new user data
            const newUser = new users({
                //left and right same name like username:username we can write usrename
                username,
                email,
                password,
                profileImg
            })
            //to save new user data use .save() method . "save() is mongoDB method"
            await newUser.save()
            const token = jwt.sign({ userMail: newUser.email, role: newUser.role }, process.env.jwtSecretKey)
            console.log(token);
            res.status(200).json({user:newUser, token})

        }

    } catch (error) {
        res.status(500).json(error)
    }

}












