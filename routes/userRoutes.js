const express = require("express");
const router = express.Router();

const {getUsers, addUser, getUserById} = require("../controller/userController");

router.get("/users", getUsers);

router.post("/users", addUser);

router.get("/users/:id", getUserById);


module.exports = router;