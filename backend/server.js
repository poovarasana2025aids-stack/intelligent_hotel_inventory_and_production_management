const express=require("express")
const cors=require("cors")

const connectDB=require("./config/db")
const dotenv=require("dotenv")
dotenv.config()
//connectDB()

const userRoutes=require("./routes/userRoutes")
const authRoutes = require("./routes/authRoutes")
const errorhandlingmiddleware = require("./middleware/errorhandlingmiddleware")
const limiter = require("./middleware/ratelimitmiddleware")
const app=express()
//app.use(cors())

const allowedorigins=[
     "http://localhost:5173",
     "https://intelligent-hotel-inventory-and-pro.vercel.app"
]
const corsOptions={
    origin:function(origin,callback){
        if(!origin){
            return callback(null,true)
        }
        if(allowedorigins.includes(origin)){
            callback(null,true)
        }else{
            callback(new Error("Not allowed by CORS"))
        }
    },
    method:["GET","POST","PUT","DELETE","PATCH"],
    allowedheader:["Content-type","Authorization"]
}
app.use(cors(corsOptions))
app.use(express.json())
//app.get("/api/get",(req,res)=>{
   // res.status(200).json({
    //    success:true,
     //   message:"ok success"
   // })
//})
app.use("/api/users",limiter,userRoutes);
app.use("/api/auth",limiter,authRoutes);
app.use(errorhandlingmiddleware)

connectDB().then(()=>{
app.listen(5001,()=>{
    console.log("Server is running on port 5001")
    console.log("operation success")
})
})