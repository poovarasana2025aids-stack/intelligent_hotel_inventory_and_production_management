import { useForm } from "react-hook-form";
import { useNavigate } from "react-router-dom";
import { zodResolver } from "@hookform/resolvers/zod";
import { registerschema } from "../../components/registerschema";
import API from "../../components/api";

function Register(){
    const navigate = useNavigate()
    const {register,handleSubmit,formState:{errors}}=useForm({
        resolver: zodResolver(registerschema)
    });
    const onSubmit=async(data)=>{
        console.log(data);
        try{
            const response=await API.post("/api/users/register",data);
            console.log(response.data);
            if(response.data.success === true){
                alert("Register Success");
                navigate("/");
            }else{
                alert(response.data.message)
            }
         }
        catch(error){
            console.log(error);
            alert(error.response?.data?.message);
        }
    };

    return (
        <>
        <div className="min-h-screen bg-[#f7f9fc] flex items-center justify-center p-4">
            <div className="bg-white w-full max-w-2xl rounded-2xl border border-slate-200 shadow-sm p-6 sm:p-8">
            <div className="text-center mb-7">
                <h2 className="text-3xl font-bold text-center mt-5 text-gray-900">Register Page</h2>
            </div>
            <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Full Name</label>
                    <input type="text" placeholder="Enter your name"  {...register("name")}
                        className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-teal-500"/>
                    <p className="text-red-500 text-xs mt-1">{errors.name?.message}</p>
                        </div>
                        <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Work Email</label>
                    <input type="email" placeholder="Enter your email" {...register("email")}
                        className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-teal-500"/>
                        <p className="text-red-500 text-xs mt-1">{errors.email?.message}</p>
                        </div>
                        <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Password</label>
                    <input type="password" placeholder="Enter password" {...register("password")}
                        className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-teal-500"/>
                        <p className="text-red-500 text-xs mt-1">{errors.password?.message}</p>
                    </div>
                    <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Age</label>
                     <input type="number" placeholder="Enter your age" {...register("age")}
                        className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-teal-500"/>
                        <p className="text-red-500 text-xs mt-1"> {errors.age?.message}</p>
                    </div>
                    <div>
                     <label className="block text-sm font-medium text-gray-700 mb-1">Phone Number</label>
                     <input  type="tel" placeholder="Enter phone number"  {...register("phone")}
                                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-teal-500"/>
                        <p className="text-red-500 text-xs mt-1"> {errors.phone?.message} </p>
                        </div>
                        <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Select Your Role</label>
                    <select {...register("role")} className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-teal-500 bg-white" >
                        <option value="">Select Role</option>
                        <option value="Hotel Manager">Hotel Manager</option>
                         <option value="Store keeper">Store keeper</option>
                        <option value="Executive Chef">Executive Chef</option>
                        <option value="Kitchen Staff">Kitchen Staff</option>
                        <option value="Purchase Manager">Purchase Manager</option>
                    </select>
                    <p className="text-red-500 text-xs mt-1"> {errors.role?.message}</p>
                </div>
                <div className="sm:col-span-2">
                <label className="block text-sm font-medium text-gray-700 mb-1"> Hotel Branch</label>
                <input type="text" placeholder="Enter your hotel branch" {...register("branch")}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-teal-500"/>
                <p className="text-red-500 text-xs mt-1">{errors.branch?.message}</p>
                </div>
                </div>
                <button type="submit" className="w-full py-2.5 px-4 bg-teal-600 hover:bg-teal-700 text-white font-medium rounded-lg transition-colors cursor-pointer" > Submit</button>
            </form>
            <p className="text-center text-sm text-gray-500 mt-6"> Already have an account?
            <span onClick={() => navigate("/")} className="text-teal-700 font-semibold ml-2 hover:underline cursor-pointer">  Login</span>
            </p>
            </div>
        </div>
        </>
    );
}

export default Register;
