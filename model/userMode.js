const mongoose = require("mongoose")

const userSchema = new mongoose.Schema({
    username : {
        type: String,
        require: true //we set it true because it mandatory in register/login
    },
    email: {
        type: String,
        require: true
    },
    password: {
        type: String,
        require: true
    },
    profile: {
        type: String,
        default: ""
    },
    role: {
        type: String,
        default: "user"
    },
    status: {
        type: String,
        default: "pending"
    }
    
})
const users = mongoose.model("users",userSchema)
module.exports = users