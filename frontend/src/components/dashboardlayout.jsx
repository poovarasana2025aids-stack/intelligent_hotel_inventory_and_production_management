
import { Link, useNavigate } from "react-router-dom";
import { getSession, logout } from "../utils/auth";

function DashboardLayout({ title, description, menu, stats, actions, activities }) {

    const navigate = useNavigate();
    const user = getSession();

    function handleLogout() {
        logout();
        navigate("/");
    }

    return (

        <div className="min-h-screen bg-slate-50 flex">

            {/* SIDEBAR */}

            <aside className="hidden md:flex w-64 bg-white border-r border-slate-200 flex-col">

                <div className="p-6 border-b border-slate-100">

                    <h1 className="text-2xl font-bold text-teal-700">
                        StockIQ
                    </h1>

                    <p className="text-xs text-slate-500 mt-1">
                        Hotel Inventory System
                    </p>

                </div>

                <div className="p-5">

                    <p className="text-xs uppercase font-bold text-slate-400 mb-4">
                        Main Menu
                    </p>

                    <div className="space-y-2">

                        {menu.map((item, index) => (

                            <div
                                key={index}
                                className={`flex items-center gap-3 px-4 py-3 rounded-lg text-sm ${
                                    index === 0
                                        ? "bg-teal-50 text-teal-700 font-semibold"
                                        : "text-slate-600 hover:bg-slate-50"
                                }`}
                            >
                                <span>{item.icon}</span>
                                {item.name}
                            </div>

                        ))}

                    </div>

                </div>

                <div className="mt-auto p-5 border-t border-slate-100">

                    <button
                        onClick={handleLogout}
                        className="w-full text-left text-red-600 font-medium text-sm hover:bg-red-50 p-3 rounded-lg"
                    >
                        ↪ Logout
                    </button>

                </div>

            </aside>

            {/* MAIN CONTENT */}

            <main className="flex-1 min-w-0">

                {/* TOP NAVBAR */}

                <header className="bg-white border-b border-slate-200 px-5 sm:px-8 py-4 flex justify-between items-center">

                    <div>
                        <h2 className="font-bold text-slate-800">
                            StockIQ Dashboard
                        </h2>

                        <p className="text-xs text-slate-500 mt-1">
                            Inventory and Kitchen Management
                        </p>
                    </div>

                    <div className="flex items-center gap-3">

                        <div className="hidden sm:block text-right">

                            <p className="text-sm font-semibold text-slate-800">
                                {user?.name}
                            </p>

                            <p className="text-xs text-slate-500">
                                {user?.role}
                            </p>

                        </div>

                        <div className="w-10 h-10 bg-teal-100 text-teal-700 rounded-full flex items-center justify-center font-bold">
                            {user?.name?.charAt(0).toUpperCase()}
                        </div>

                    </div>

                </header>

                {/* DASHBOARD BODY */}

                <div className="p-5 sm:p-8">

                    <div className="mb-7">

                        <h1 className="text-2xl font-bold text-slate-800">
                            {title}
                        </h1>

                        <p className="text-sm text-slate-500 mt-2">
                            {description}
                        </p>

                        <p className="text-xs text-teal-700 mt-2 font-medium">
                            Branch: {user?.branch}
                        </p>

                    </div>

                    {/* STATISTICS */}

                    <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4 mb-8">

                        {stats.map((stat, index) => (

                            <div
                                key={index}
                                className="bg-white border border-slate-200 rounded-xl p-5 shadow-sm"
                            >

                                <div className="flex justify-between items-center">

                                    <p className="text-sm text-slate-500">
                                        {stat.label}
                                    </p>

                                    <span className="text-xl">
                                        {stat.icon}
                                    </span>

                                </div>

                                <h2 className="text-2xl font-bold text-slate-800 mt-3">
                                    {stat.value}
                                </h2>

                                <p className="text-xs text-slate-500 mt-2">
                                    {stat.note}
                                </p>

                            </div>

                        ))}

                    </div>

                    {/* QUICK ACTIONS */}

                    <div className="mb-8">

                        <h2 className="text-lg font-bold text-slate-800 mb-4">
                            Quick Actions
                        </h2>

                        <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-4">

                            {actions.map((action, index) => (

                                <button
                                    key={index}
                                    type="button"
                                    onClick={action.onClick}
                                    className="bg-white border border-slate-200 rounded-xl p-5 text-left hover:border-teal-400 hover:shadow-md transition"
                                >

                                    <span className="text-2xl">
                                        {action.icon}
                                    </span>

                                    <h3 className="font-semibold text-slate-800 mt-3">
                                        {action.title}
                                    </h3>

                                    <p className="text-xs text-slate-500 mt-2">
                                        {action.description}
                                    </p>

                                </button>

                            ))}

                        </div>

                    </div>

                    {/* RECENT ACTIVITIES */}

                    <div className="bg-white border border-slate-200 rounded-xl p-5">

                        <h2 className="font-bold text-slate-800 mb-5">
                            Recent Activities
                        </h2>

                        <div className="space-y-4">

                            {activities.map((activity, index) => (

                                <div
                                    key={index}
                                    className="flex items-start gap-3 border-b border-slate-100 pb-4 last:border-0"
                                >

                                    <div className="w-9 h-9 bg-teal-50 rounded-full flex items-center justify-center">
                                        {activity.icon}
                                    </div>

                                    <div className="flex-1">

                                        <p className="text-sm font-medium text-slate-700">
                                            {activity.title}
                                        </p>

                                        <p className="text-xs text-slate-500 mt-1">
                                            {activity.description}
                                        </p>

                                    </div>

                                    <span className="text-xs text-slate-400">
                                        {activity.time}
                                    </span>

                                </div>

                            ))}

                        </div>

                    </div>

                </div>

            </main>

        </div>

    );
}

export default DashboardLayout;
