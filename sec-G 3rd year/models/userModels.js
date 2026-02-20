const user=[]


const getAllUser=() => {
    return user
}

const addUser=(newUser) => {
    user.push(newUser)
}

const getUserById=(id) => {
    return user.find((user) => user.id === id)
}

const findIndexbyId=(id) => {
    return user.findIndex((user) => user.id === id)
}


const updateUser=(id,newUser) => {
    
    user[id] = newUser
}

module.exports={getAllUser 
    ,addUser,
    getUserById,
    findIndexbyId,
    updateUser
}
