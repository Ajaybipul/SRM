const express= require("express")

const userController = require("../controllers/userController")

const router= express.Router()


router.get("/users" , userController.getAllUserController)

router.post("/users" , userController.addUserController)

router.get("/users/:id" , userController.getUserByIdController)

router.put("/users/:id" , userController.updateUserController)

module.exports=router