const multer = require("multer");

const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    cb(null, "uploads/");
  },
  filename: (req, file, cb) => {
    cb(null, file.originalname); // SIMPLE – use original name
  }
});
console.log('err')

const upload = multer({ storage });

module.exports = upload;
