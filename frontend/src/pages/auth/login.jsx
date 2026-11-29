import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import {
    authenticateUser,
    saveSession,
    demoUsers
} from "../../utils/auth";

function Login() {
    const navigate = useNavigate();
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [error, setError] = useState("");
    const dashboardRoutes = {
        "Hotel Manager": "/manager/dashboard",
        "Storekeeper": "/storekeeper/dashboard",
        "Executive Chef": "/chef/dashboard",
        "Kitchen Staff": "/kitchen/dashboard",
        "Purchase Manager": "/purchase/dashboard"
    };

    function handleLogin(e) {
        e.preventDefault();
        setError("");
        const user = authenticateUser(email, password);
        if (!user) {
            setError("Invalid email or password");
            return;
        }
        saveSession(user);
        const dashboard = dashboardRoutes[user.role];
        if (!dashboard) {
            setError("Invalid user role");
            return;
        }
        navigate(dashboard);
    }
    function handleRoleSwitch(user) {
        setEmail(user.email);
        setPassword(user.password);
        setError("");
    }
    return (
    <div className="min-h-screen bg-[#f7f9fc] flex flex-col items-center justify-center px-4 py-8">
        <div className="bg-white w-full max-w-md rounded-2xl border border-slate-200 shadow-sm p-6 sm:p-8">
            <h2 className="text-3xl font-bold text-center text-gray-800 mb-6">Login</h2>

                <form onSubmit={handleLogin} className="space-y-4">
                    <div>
                        <label className="block text-sm font-semibold text-slate-700 mb-2"> Work Email</label>
                        <div className="border border-slate-200 rounded-xl px-3 focus-within:border-teal-600 focus-within:ring-2 focus-within:ring-teal-100">

                            <input type="email" required placeholder="Enter your work email" value={email} onChange={(e) => setEmail(e.target.value)} className="w-full py-3 outline-none text-sm text-slate-700"/>
                        </div>
                    </div>
                    <div>
                        <label className="block text-sm font-semibold text-slate-700 mb-2">Password</label>
                        <div className="border border-slate-200 rounded-xl px-3 focus-within:border-teal-600 focus-within:ring-2 focus-within:ring-teal-100">

                            <input type="password" required placeholder="Enter your password" value={password} onChange={(e) => setPassword(e.target.value)}
                                className="w-full py-3 outline-none text-sm text-slate-700"/>

                        </div>
                    </div>
                    {error && (
                        <p className="text-sm text-red-600">{error}</p>)}
                        <button type="submit"
                        className="w-full bg-teal-600 hover:bg-teal-700 text-white font-semibold py-3 rounded-xl transition duration-200">
                        Sign In to Dashboard
                        </button>
                </form>
            </div>
            <div className="w-full max-w-md mt-6">
                <p className="text-xs font-semibold tracking-wider text-slate-500 mb-3">ROLE SWITCHER</p>
                <div className="space-y-2">
                    {demoUsers.map((user, index) => {

                        const styles = [
                            {
                                box: "bg-teal-50 border-teal-200",
                                text: "text-teal-800"
                            },
                            {
                                box: "bg-sky-50 border-sky-200",
                                text: "text-sky-800"
                            },
                            {
                                box: "bg-amber-50 border-amber-200",
                                text: "text-amber-800"
                            },
                            {
                                box: "bg-violet-50 border-violet-200",
                                text: "text-violet-800"
                            },
                            {
                                box: "bg-rose-50 border-rose-200",
                                text: "text-rose-800"
                            }
                        ];

                        return (
                        <button type="button" key={user.email} onClick={() => handleRoleSwitch(user)}
                                className={`w-full border rounded-xl p-4 text-left hover:shadow-sm transition ${styles[index].box}`} >
                                    <div className="flex justify-between items-center gap-2">
                                        <p className={`text-sm font-bold ${styles[index].text}`}>{user.role}</p>
                                    <span className="hidden sm:block text-xs text-slate-500">
                                        {user.email}
                                    </span>
                                </div>
                        </button>

                        );
                    })}
                </div>
                <p className="text-center text-sm text-slate-500 mt-6">Don't have an account?{" "}
                    <Link to="/register" className="text-teal-700 font-semibold hover:underline">Register</Link>
                </p>
            </div>
        </div>
    );
}

export default Login;
