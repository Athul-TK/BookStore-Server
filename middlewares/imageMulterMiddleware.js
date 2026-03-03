const muiter = require('multer');

//multer configuration  
//storage - to store file in disk
const storage = muiter.diskStorage({
    destination: (req, file, cb) => {
        cb(null, './imageUploads')
    },
    filename: (req, file, cb) => {
        cb(null, `Image - ${Date.now()} - ${file.originalname}`)
    }
})
//fileFilter - to filter file type
const fileFilter = (req, file, cb) => {
    if (file.mimetype === 'image/jpeg' || file.mimetype === 'image/png' || file.mimetype === 'image/jpg') {
        cb(null, true)
    } else {
        cb(null, false)
        return cb(new Error('Only JPG , JPEG and PNG files are allowed'))
    }
}



const multerConfig = muiter({
    storage,
    fileFilter
})

module.exports = multerConfig 
