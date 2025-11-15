const express = require("express");
const authController = require("../controller/authController");
const router = express.Router();
const upload = require("../middleware/upload");
//  upload.single("profilePic")
console.log('err-r')
router.post("/register", upload.single("profilePic"), authController.register);
router.post("/login",  authController.login);


module.exports = router;
