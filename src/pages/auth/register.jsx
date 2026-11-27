
import { Link, useNavigate } from "react-router-dom";
import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import { registerschema } from "../../components/registerschema";

function Register(){
    const navigate = useNavigate();
    const {register,handleSubmit,formState:{ errors }} = useForm({
        resolver:zodResolver(registerschema)
    });

    function handleregister(data){

        console.log("Name:", data.name);
        console.log("Email:", data.email);
        console.log("Password:", data.password);
        console.log("Age:", data.age);
        console.log("Phone:", data.phone);
        console.log("Role:", data.role);
        console.log("Branch:", data.branch);
        alert("Registration successful");
        navigate("/");
    }
    return (
        <>
             <div className="min-h-screen bg-gradient-to-br from-slate-900 via-slate-800 to-green-950 flex items-center justify-center p-4">

        <div className="bg-white w-full max-w-2xl rounded-2xl shadow-2xl p-8">

            {/* Heading */}
            <div className="text-center mb-7">
                <h1 className="text-3xl font-bold text-green-800">
                    Hotel Inventory Management
                </h1>

                <p className="text-gray-500 mt-2">
                    Create your account to get started
                </p>

                <h2 className="text-2xl font-semibold text-gray-800 mt-5">
                    Create Account
                </h2>
            </div>

            {/* Registration Form */}
            <form onSubmit={handleSubmit(handleregister)}>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-5">

                    {/* Name */}
                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">
                            Full Name
                        </label>
                        <input
                            type="text"
                            placeholder="Enter your name"
                            {...register("name")}
                            className="w-full border border-gray-300 rounded-lg px-4 py-3 outline-none focus:border-green-600 focus:ring-2 focus:ring-green-100"
                        />
                        <p className="text-red-500 text-sm mt-1">
                            {errors.name?.message}
                        </p>
                    </div>

                    {/* Email */}
                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">
                            Email Address
                        </label>
                        <input
                            type="email"
                            placeholder="Enter your email"
                            {...register("email")}
                            className="w-full border border-gray-300 rounded-lg px-4 py-3 outline-none focus:border-green-600 focus:ring-2 focus:ring-green-100"
                        />
                        <p className="text-red-500 text-sm mt-1">
                            {errors.email?.message}
                        </p>
                    </div>

                    {/* Password */}
                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">
                            Password
                        </label>
                        <input
                            type="password"
                            placeholder="Enter your password"
                            {...register("password")}
                            className="w-full border border-gray-300 rounded-lg px-4 py-3 outline-none focus:border-green-600 focus:ring-2 focus:ring-green-100"
                        />
                        <p className="text-red-500 text-sm mt-1">
                            {errors.password?.message}
                        </p>
                    </div>

                    {/* Age */}
                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">
                            Age
                        </label>
                        <input
                            type="number"
                            placeholder="Enter your age"
                            {...register("age")}
                            className="w-full border border-gray-300 rounded-lg px-4 py-3 outline-none focus:border-green-600 focus:ring-2 focus:ring-green-100"
                        />
                        <p className="text-red-500 text-sm mt-1">
                            {errors.age?.message}
                        </p>
                    </div>

                    {/* Phone */}
                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">
                            Phone Number
                        </label>
                        <input
                            type="text"
                            placeholder="Enter your phone number"
                            {...register("phone")}
                            className="w-full border border-gray-300 rounded-lg px-4 py-3 outline-none focus:border-green-600 focus:ring-2 focus:ring-green-100"
                        />
                        <p className="text-red-500 text-sm mt-1">
                            {errors.phone?.message}
                        </p>
                    </div>

                    {/* Role */}
                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">
                            Select Your Role
                        </label>
                        <select
                            {...register("role")}
                            className="w-full border border-gray-300 rounded-lg px-4 py-3 outline-none focus:border-green-600 focus:ring-2 focus:ring-green-100 bg-white"
                        >
                            <option value="">Select Role</option>
                            <option value="Storekeeper">Storekeeper</option>
                            <option value="Chef">Chef</option>
                            <option value="Kitchen Staff">Kitchen Staff</option>
                            <option value="Purchase Manager">Purchase Manager</option>
                        </select>
                        <p className="text-red-500 text-sm mt-1">
                            {errors.role?.message}
                        </p>
                    </div>

                    {/* Branch */}
                    <div className="md:col-span-2">
                        <label className="block text-sm font-medium text-gray-700 mb-1">
                            Hotel Branch
                        </label>
                        <input
                            type="text"
                            placeholder="Enter your branch"
                            {...register("branch")}
                            className="w-full border border-gray-300 rounded-lg px-4 py-3 outline-none focus:border-green-600 focus:ring-2 focus:ring-green-100"
                        />
                        <p className="text-red-500 text-sm mt-1">
                            {errors.branch?.message}
                        </p>
                    </div>

                </div>

                {/* Register Button */}
                <button
                    type="submit"
                    className="w-full bg-green-700 hover:bg-green-800 text-white font-semibold py-3 rounded-lg mt-7 transition duration-300"
                >
                    Create Account
                </button>

            </form>

            {/* Login Link */}
            <p className="text-center text-gray-600 mt-6">
                Already have an account?
                <Link
                    to="/"
                    className="text-green-700 font-semibold ml-2 hover:underline"
                >
                    Login
                </Link>
            </p>

        </div>
    </div>
    </>
);
}

export default Register;