const mongoose = require("mongoose")
const {Schema} = mongoose;


const userSchema = new Schema({
    username:{
        type:String,
        required: true,
        unique: true,
        minlength:3

    },
    email:{
        type: String,
    required: true,
    unique: true,
    lowercase: true,
    trim: true,
    match: /^[^\s@]+@[^\s@]+\.[^\s@]+$/
    },
    password:{
        type:password,
        required: true,
        minlength: 8
    },
    repositories:[
        {default:[],
            type:Schema.Types.ObjectId,
            ref:"Repository",
        }
    ],
    followedUsers:[
        {default:[],
            type:Schema.Types.ObjectId,
            ref:"Users",
        }
    ],
    starRepos: [
        {
            default:[],
            type:Schema.Types.ObjectId,
            ref:"Repository",
        }
    ]

});

const User = mongoose.model("User",userSchema)

module.exports = User;