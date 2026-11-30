
import { Link, useNavigate } from "react-router-dom";
import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import { registerschema } from "../../components/registerschema";
import { registerAPI } from "../../utils/api";
import API from "../../components/api";

function Register() {
    const navigate = useNavigate();

    const {
        register,
        handleSubmit,
        formState: { errors, isSubmitting }
    } = useForm({
        resolver: zodResolver(registerschema)
    });

    async function handleregister(data) {
        try {
            const newUser = {
                name: data.name,
                email: data.email,
                password: data.password,
                age: Number(data.age),
                phone: data.phone,
                role: data.role,
                branch: data.branch
            };

            // Send registration data to backend
            const response = await API.post(
                "/api/users/register",
                newUser
            );

            alert(response.data.message);

            // Navigate to login after successful registration
            navigate("/");

        } catch (error) {
            //alert(error.message);
            alert(error.response?.data?.message || "Registration failed");
        }
    }

    return (
        <div className="min-h-screen bg-[#f7f9fc] flex items-center justify-center px-4 py-8">

            <div className="bg-white w-full max-w-2xl rounded-2xl border border-slate-200 shadow-sm p-6 sm:p-8">

                <div className="text-center mb-7">
                    <p className="text-sm text-slate-500 mt-1">
                        Intelligent Hotel Inventory Management
                    </p>

                    <h2 className="text-xl font-semibold text-slate-800 mt-5">
                        Create Your Account
                    </h2>
                </div>

                <form onSubmit={handleSubmit(handleregister)} className="space-y-4">

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">

                        <div>
                            <label className="text-sm font-semibold text-slate-700">
                                Full Name
                            </label>

                            <input
                                type="text"
                                placeholder="Enter your name"
                                {...register("name")}
                                className="w-full mt-2 border border-slate-200 rounded-xl px-4 py-3 outline-none focus:border-teal-600"
                            />

                            <p className="text-red-500 text-xs mt-1">
                                {errors.name?.message}
                            </p>
                        </div>

                        <div>
                            <label className="text-sm font-semibold text-slate-700">
                                Work Email
                            </label>

                            <input
                                type="email"
                                placeholder="Enter your email"
                                {...register("email")}
                                className="w-full mt-2 border border-slate-200 rounded-xl px-4 py-3 outline-none focus:border-teal-600"
                            />

                            <p className="text-red-500 text-xs mt-1">
                                {errors.email?.message}
                            </p>
                        </div>

                        <div>
                            <label className="text-sm font-semibold text-slate-700">
                                Password
                            </label>

                            <input
                                type="password"
                                placeholder="Create password"
                                {...register("password")}
                                className="w-full mt-2 border border-slate-200 rounded-xl px-4 py-3 outline-none focus:border-teal-600"
                            />

                            <p className="text-red-500 text-xs mt-1">
                                {errors.password?.message}
                            </p>
                        </div>

                        <div>
                            <label className="text-sm font-semibold text-slate-700">
                                Age
                            </label>

                            <input
                                type="number"
                                placeholder="Enter your age"
                                {...register("age")}
                                className="w-full mt-2 border border-slate-200 rounded-xl px-4 py-3 outline-none focus:border-teal-600"
                            />

                            <p className="text-red-500 text-xs mt-1">
                                {errors.age?.message}
                            </p>
                        </div>

                        <div>
                            <label className="text-sm font-semibold text-slate-700">
                                Phone Number
                            </label>

                            <input
                                type="tel"
                                placeholder="Enter phone number"
                                {...register("phone")}
                                className="w-full mt-2 border border-slate-200 rounded-xl px-4 py-3 outline-none focus:border-teal-600"
                            />

                            <p className="text-red-500 text-xs mt-1">
                                {errors.phone?.message}
                            </p>
                        </div>

                        <div>
                            <label className="text-sm font-semibold text-slate-700">
                                Select Your Role
                            </label>

                            <select
                                {...register("role")}
                                className="w-full mt-2 border border-slate-200 rounded-xl px-4 py-3 outline-none focus:border-teal-600 bg-white"
                            >
                                <option value="">Select Role</option>
                                <option value="Hotel Manager">Hotel Manager</option>
                                <option value="Storekeeper">Storekeeper</option>
                                <option value="Executive Chef">Executive Chef</option>
                                <option value="Kitchen Staff">Kitchen Staff</option>
                                <option value="Purchase Manager">Purchase Manager</option>
                            </select>

                            <p className="text-red-500 text-xs mt-1">
                                {errors.role?.message}
                            </p>
                        </div>

                        <div className="sm:col-span-2">
                            <label className="text-sm font-semibold text-slate-700">
                                Hotel Branch
                            </label>

                            <input
                                type="text"
                                placeholder="Enter your hotel branch"
                                {...register("branch")}
                                className="w-full mt-2 border border-slate-200 rounded-xl px-4 py-3 outline-none focus:border-teal-600"
                            />

                            <p className="text-red-500 text-xs mt-1">
                                {errors.branch?.message}
                            </p>
                        </div>

                    </div>

                    <button
                        type="submit"
                        disabled={isSubmitting}
                        className="w-full bg-teal-600 hover:bg-teal-700 disabled:opacity-50 text-white font-semibold py-3 rounded-xl transition duration-200"
                    >
                        {isSubmitting ? "Registering..." : "Create Account"}
                    </button>

                </form>

                <p className="text-center text-sm text-slate-500 mt-6">
                    Already have an account?

                    <Link to="/" className="text-teal-700 font-semibold ml-2 hover:underline">
                        Sign In
                    </Link>
                </p>

            </div>
        </div>
    );
}

export default Register;
