
import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";


function Login() {
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const navigate=useNavigate();
    function handleLogin(e) {
        e.preventDefault();
        console.log("Email:", email);
        console.log("Password:", password);
        alert("Login successful");
        navigate("/alertsummary")

        }
    return (
    <div className="min-h-screen flex items-center justify-center bg-gray-100 px-4">
        <div className="bg-white w-full max-w-md p-8 rounded-xl shadow-lg">
            <div className="text-center mb-8">
                    <h1 className="text-2xl font-bold text-green-800">Hotel Inventory</h1>
                    <p className="text-gray-500 mt-2">Management System</p>
                    <h2 className="text-xl font-semibold text-gray-800 mt-6">Login to Your Account</h2>
            </div>
            <form onSubmit={handleLogin} className="space-y-5">
                <div>
                    <label className="block text-gray-700 font-medium mb-2">Email Address</label>
                    <input type="email" required placeholder="Enter your email" value={email} onChange={(e) => setEmail(e.target.value)}
                            className="w-full border border-gray-300 rounded-lg px-4 py-3 outline-none focus:ring-2 focus:ring-green-600"/>
                </div>
                <div>
                    <label className="block text-gray-700 font-medium mb-2">Password</label>
                    <input type="password" required placeholder="Enter your password" value={password} onChange={(e) => setPassword(e.target.value)}
                            className="w-full border border-gray-300 rounded-lg px-4 py-3 outline-none focus:ring-2 focus:ring-green-600"/>
                </div>
                <button type="submit" className="w-full bg-green-700 text-white py-3 rounded-lg font-semibold hover:bg-green-800 transition duration-200">Login</button>
            </form>
            <div className="text-center mt-6">
                    <p className="text-sm text-gray-500">Authorized Hotel Staff Only</p>
                    <p className="text-gray-600 mt-4">Don't have an account?{" "}
                        <Link to="/register" className="text-green-700 font-semibold hover:underline">Register</Link>
                    </p>
            </div>

        </div>
    </div>
    );
}
export default Login;
