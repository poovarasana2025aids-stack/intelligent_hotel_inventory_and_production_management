import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";


function Register() {
    const [name,setName]=useState(" ")
    const [email,setEmail]=useState(" ")
    const [password,setpassword]=useState(" ");
    const [confirmpassword,setConfirmpassword]=useState(" ");
    const navigate=useNavigate();

    function handleregister(e){
        e.preventDefault();
        if(password!==confirmpassword){
            alert("Password not match");
        }
        else{
            console.log("Name:",name)
            console.log("Email:",email)
            console.log("Password:",password)
            alert("Registration successful");
            navigate("/")
        }
    }
    return (  
        <>
        <h1>Hotel Inventory Management System</h1>
        <h2>Create Account</h2>
        <form onSubmit={handleregister}>
            <input label="Full Name" type="text" required placeholder="Enter your name" value={name} onChange={(e)=>setName(e.target.value)}/>
             <input label="Email" type="email" required placeholder="Enter your email" value={email} onChange={(e)=>setEmail(e.target.value)}/>
              <input label="Password" type="password" required placeholder="Enter your password" value={password} onChange={(e)=>setPassword(e.target.value)}/>
               <input label="Confirm Password" type="password" required placeholder="Confirm your password" value={confirmpassword} onChange={(e)=>setConfirmpassword(e.target.value)}/>
                <button type="submit" className="bg-green-700 text-white ">Register</button>

        </form>
        <p>Already have an account?
        <Link to="/">Login</Link>
        </p>


        </>

    );
}

export default Register;