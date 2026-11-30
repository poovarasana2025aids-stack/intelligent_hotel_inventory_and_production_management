const mongoose = require("mongoose");
const userSchema = new mongoose.Schema(
    {
        name: {
            type: String,
            required: true,
            trim: true
        },

        email: {
            type: String,
            required: true,
            unique: true,
            lowercase: true,
            trim: true
        },

        password: {
            type: String,
            required: true
        },

        age: {
            type: Number,
            required: true
        },

        phone: {
            type: String,
            required: true
        },

        role: {
            type: String,
            required: true,
            enum: [
                "Hotel Manager",
                "Storekeeper",
                "Executive Chef",
                "Kitchen Staff",
                "Purchase Manager"
            ]
        },

        branch: {
            type: String,
            required: true,
            trim: true
        }
    },
    {
        timestamps: true
    }
);

module.exports = mongoose.model("User", userSchema);
