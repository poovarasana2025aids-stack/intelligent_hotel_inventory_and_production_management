import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import API from "../../components/api";
import { jwtDecode} from "jwt-decode";

function Login() {
    const [logindata,setLogindata]=useState({
        email: "",
        password: ""
    })
    const navigate=useNavigate();
    function handleChange(e){
        setLogindata({
            ...logindata,
            [e.target.name]: e.target.value
        })
    }
    const handlesubmit=async(event)=>{
        event.preventDefault();
        try{
            const response = await API.post("/api/users/login",logindata)
            console.log(response.data);
            if(response.data.success===true){
                localStorage.setItem("token",response.data.token)
                const decode=jwtDecode(response.data.token)
                console.log(decode)
                console.log(decode.role)
                
                alert("Login Success");
                const user = response.data.user
               // console.log(user);
                //console.log(user.role);

                if(decode.role==="Hotel Manager"){
                navigate("/managerdashboard",{state:user})
            }
            else if(decode.role==="Store keeper"){
                navigate("/storekeeperdashboard",{state:user})
            }
            else if(decode.role==="Executive Chef"){
                navigate("/chefdashboard",{state:user})
            }
            else if(decode.role==="Kitchen Staff"){
                navigate("/kitchendashboard",{state:user})
            }
            else if(decode.role==="Purchase Manager"){
                navigate("/purchasedashboard",{state:user})
            }
            else{
                alert("Invalid user role")
            }
        }
        }catch(error){
           // console.log(error.response?.data);
            alert(error.response?.data?.message|| "Login failed");
            console.log("Status code",error.response?.status);
            console.log("backend response",error.response?.data);
    }
    }
return (
        <>
        <div className="min-h-screen flex items-center justify-center bg-gray-100">
            <form onSubmit={handlesubmit}
                    className="w-full max-w-md bg-white p-8 rounded-xl shadow-lg" >
                    <h2 className="text-3xl font-bold text-center text-gray-800 mb-8"> Login</h2>
                    <div className="mb-5">
                    <label className="block text-sm font-semibold text-gray-700 mb-2">Email</label>
                    <input type="email" placeholder="Enter email" name="email" value={logindata.email} onChange={handleChange} required
                            className="w-full px-4 py-3 border border-gray-300 rounded-lg outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"/>
                    </div>
                    <div className="mb-6">
                        <label className="block text-sm font-semibold text-gray-700 mb-2"> Password</label>
                        <input type="password" placeholder="Enter the password" name="password" value={logindata.password} onChange={handleChange} required
                            className="w-full px-4 py-3 border border-gray-300 rounded-lg outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"/>
                    </div>
                    <button type="submit"
                        className="w-full bg-blue-600 text-white py-3 rounded-lg font-semibold hover:bg-blue-700 transition duration-200" >Login</button>
                </form>
            </div>
        </>
    )
}

export default Login;
