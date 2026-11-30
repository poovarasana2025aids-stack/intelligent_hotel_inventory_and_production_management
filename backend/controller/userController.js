
const User = require("../models/user");

const registerUser = async (req, res) => {
    try {
        const { name, email, password, age, phone, role, branch } = req.body;

        if (!name || !email || !password || !age || !phone || !role || !branch) {
            return res.status(400).json({
                success: false,
                message: "All fields are required"
            });
        }

        const existinguser = await User.findOne({ email });

        if (existinguser) {
            return res.status(409).json({
                success: false,
                message: "User already exists",
                data: email
            });
        }

        const data = new User({
            name,
            email,
            password,
            age,
            phone,
            role,
            branch
        });

        await data.save();

        return res.status(200).json({
            success: true,
            message: "Data stored successfully",
            data: {
                id: data._id,
                name: data.name,
                email: data.email,
                age: data.age,
                phone: data.phone,
                role: data.role,
                branch: data.branch
            }
        });

    } catch (error) {
        return res.status(500).json({
            success: false,
            message: "Registration failed",
            data: error.message
        });
    }
};


const loginuser = async (req, res) => {
    try {
        const { email, password } = req.body;

        if (!email || !password) {
            return res.status(400).json({
                success: false,
                message: "Email and password are required"
            });
        }

        const user = await User.findOne({ email });

        if (!user) {
            return res.status(400).json({
                success: false,
                message: "No user ID found"
            });
        }

        if (user.password !== password) {
            return res.status(400).json({
                success: false,
                message: "Password is wrong"
            });
        }

        return res.status(200).json({
            success: true,
            message: "Login success",
            data: {
                id: user._id,
                name: user.name,
                email: user.email,
                age: user.age,
                phone: user.phone,
                role: user.role,
                branch: user.branch
            }
        });

    } catch (error) {
        return res.status(500).json({
            success: false,
            message: "Login failed",
            data: error.message
        });
    }
};

module.exports = { registerUser, loginuser };
