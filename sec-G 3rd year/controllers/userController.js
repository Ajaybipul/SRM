const user= require("../models/userModels")



const getAllUserController= (req, res) => {
    const users = user.getAllUser()
    res.send(users)
}

const addUserController= (req, res) => {
    const newUser = req.body
    user.addUser(newUser)
    res.status(201).send(user.getAllUser())
}

const getUserByIdController= (req, res) => {
    const id = Number(req.params.id)
    const users = user.getUserById(id)
    if(!users){
        return res.status(404).send("User not found")
    }
    res.send(users)
}


const updateUserController=( req,res)=>{
    const id=Number(req.params.id)
    const userId=user.findIndexbyId(id)
    if(!userId){
        return res.status(404).send("User not found")
    }
    const updatedUser=req.body
    user.updateUser(userId,updatedUser)
    res.send(user.getAllUser())
}

module.exports={getAllUserController ,addUserController ,getUserByIdController ,updateUserController}