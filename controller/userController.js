
const getUsers = (req, res)=>{
    res.send("Fetching all users");
};


const addUser = (req, res)=>{
    res.send("Adding new user");
};


const getUserById = (req, res)=>{
    const userId = req.params.id;
    res.send(`Fetching user with ID: ${userId}`);
}


module.exports = {
    getUsers,
    addUser,
    getUserById
};