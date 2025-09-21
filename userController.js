import { User } from "./users.model.js";

const addUser = async(req, res) => {
    const {name, email, mobile} = req.body;

    const user = await User.create({
        name, email, mobile
    });

    res.status(201).json({
        success : true,
        msg: "User Created successfully",
        user
    })

}

const getUsers = async (req, res) => {
    const users = await User.find();
    res.status(201).json({
        success : true,
        users
    })
}

export {
    addUser,
    getUsers
}