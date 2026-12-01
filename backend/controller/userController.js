const User=require("../models/user")
const bcrpt=require("bcrypt")

const registerUser=async(req,res)=>{
    try{
        const {name,email,password,age,phone,role,branch}=req.body
        //if (!name || !email || !password || !age || !phone || !role || !branch) {
            //return res.status(400).json({
            //success: false,
            // message: "All fields are required"
           // }) }
        const existinguser=await User.findOne({email})
        if(existinguser){
            return res.status(409).json({
                success:false,
                message:"User already exists",
                data:email
            })
        }
        const hashedpassword=await bcrpt.hash(password,10);
        const data=new User({
            name,
            email,
            password:hashedpassword,
            age,
            phone,
            role,
            branch
        })
        await data.save();
        return res.status(200).json({
            success: true,
            message: "Data stored successfully",
            data:{
                id: data._id,
                name: data.name,
                email: data.email,
                age: data.age,
                phone: data.phone,
                role: data.role,
                branch: data.branch
            }
        })
    }catch(error){
        if(error.name==="Validation error"){
            return res.status(400).json({
                success:false,
                message:"Validation error",
                data:error.message
            })
        }
        if(error.code===11000){
            return res.status(409).json({
                success:false,
                message:"Email already exists",
                data:error.message
            })
        }
        return res.status(500).json({
            success:false,
            message:"Registration failed",
            data:error.message
        })
    }
}
const loginuser=async(req,res)=>{
    try{
        const {email,password}=req.body
        if(!email||!password){
            return res.status(400).json({
                success:false,
                message:"Email and password are required"
            })
        }
        const user=await User.findOne({email})
        if(!user){
            return res.status(400).json({
                success:false,
                message:"no user id found"
            })
        }
        const validpassword=await bcrpt.compare(
            password,user.password
        )
        if(!validpassword){
            return res.status(400).json({
                success:false,
                message:"Password is wrong"
            })
        }
        return res.status(200).json({
            success:true,
            message:"Login success",
            data: user
        });
    }catch(error){
        console.log(error);
        return res.status(500).json({
            success:false,
            message:"Login failed",
            data:error.message
        });
    }
};
const getusers=async(req,res)=>{
    try{
        const users=await User.find().select("-password")
        res.status(200).json({
            success:true,
            message:"data fetched",
            data:users
        })
    }
catch(error){
    res.status(500).json({
        success:false,
        message:"data missing"
    
    });
}
}
module.exports={registerUser,loginuser,getusers};
