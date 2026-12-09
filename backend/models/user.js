const mongoose=require("mongoose");
const userSchema=new mongoose.Schema({
    name:{
        type:String,
        required:[true,"Name is required"],
        trim:true,
        minlength:[3,"Name must contains minimum of 3 characters"]
    },
    email:{
        type:String,
        required:true,
        unique:true,
        lowercase:true,
        trim:true
    },
    password:{
        type:String,
        required:true,
        minlength:[8,"password must have minimum 8 characters"]
    },
    age:{
        type:Number,
        required:true
    },
    phone:{
        type:String,
        required:true
    },
    role:{
        type:String,
        required:true,
        enum:[
            "Hotel Manager",
            "Store keeper",
            "Executive Chef",
            "Kitchen Staff",
            "Purchase Manager"
            ]
    },
    branch:{
        type:String,
        required:true,
        trim:true
    },
    profilePhoto:{
        type:String,
        default:null
    },
    profilePhotoPublicId:{
        type:String,
        default:null
}
    })

module.exports=mongoose.model("User",userSchema);
