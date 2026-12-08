const express = require("express")
const router = express.Router();

const { getusers,getuserbyid, updateuserprofile, uploadProfilePhoto, getProfilePhoto }=require("../controller/userController");
const authmiddleware = require("../middleware/authmiddleware");
const authorizedrole = require("../middleware/rolemiddleware");
const upload = require("../middleware/uploadmiddleware");

router.get("/getusers",authmiddleware,authorizedrole("Hotel Manager"),getusers)
router.get("/getuserbyid",authmiddleware,getuserbyid)
router.patch("/updateuserprofile",authmiddleware,authorizedrole("Hotel Manager"),updateuserprofile)

router.post("/upload-profile-photo",authmiddleware,upload.single("profilePhoto"),uploadProfilePhoto)
router.get("/get-profile-photo",authmiddleware,getProfilePhoto)

module.exports = router;