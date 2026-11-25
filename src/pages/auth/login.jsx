
import { useState } from "react";
import Input from "../components/Input";

function Login() {

    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");

    function handleLogin(e) {
        e.preventDefault();

        if (email === "" || password === "") {
            alert("Please fill all fields");
        }
        else {
            console.log("Email:", email);
            console.log("Password:", password);

            alert("Login successful");
        }
    }

    return (

        <div className="min-h-screen flex items-center justify-center bg-gray-100">
            <p className="text-center text-gray-500 mb-6">
                    Hotel Inventory Management System
                </p>

                <h2 className="text-xl font-semibold mb-5">Login</h2>

                <form onSubmit={handleLogin}>
                    <input label="Email" type="email" placeholder="Enter your email" value={email} onChange={(e) => setEmail(e.target.value)}/>
                    <input label="Password" type="password" placeholder="Enter your password" value={password} onChange={(e) => setPassword(e.target.value)}/>
                    <button type="submit">Login</button>

                </form>

                <p className="text-center text-sm text-gray-500 mt-5">
                    Authorized Hotel Staff Only
                </p>

            </div>

    );
}

export default Login;
