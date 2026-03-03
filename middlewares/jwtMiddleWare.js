//improt jwt for verify method
const jwt = require("jsonwebtoken")

const jwtMiddleware = ((req, res, next) => {
    console.log('inside jwt middle Ware');
    //to verify token. token authorization send from forntenfd req header
    const token = req.headers.authorization.split(" ")[1]
    console.log("Token :", token);
    try {
        const jwtResponce = jwt.verify(token, process.env.jwtSecretKey)
        console.log("Jwt Responce :", jwtResponce);
        //send userMail to next controller      
        req.payload = jwtResponce.userMail
        //send role to next controller
        req.role = jwtResponce.role
        next();

    } catch (error) {
        res.status(401).json("invalid Token",error)

    }


    

})

module.exports = jwtMiddleware