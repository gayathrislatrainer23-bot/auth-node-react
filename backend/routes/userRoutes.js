const express = require("express");
const auth = require("../middleware/authMiddleware");
const profileController =require("../controller/profileController");
const router = express.Router();


router.get("/profile", auth, profileController.getProfile);

module.exports = router;
