const express = require("express")
const router = express.Router();

const { getusers,getuserbyid, updateuserprofile }=require("../controller/userController");
const authmiddleware = require("../middleware/authmiddleware");
const authorizedrole = require("../middleware/rolemiddleware");

router.get("/getusers",authmiddleware,authorizedrole("Hotel Manager"),getusers)
router.get("/getuserbyid",authmiddleware,getuserbyid)
router.patch("/updateuserprofile",authmiddleware,authorizedrole("Hotel Manager"),updateuserprofile)

module.exports = router;