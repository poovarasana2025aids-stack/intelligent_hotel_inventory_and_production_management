
import { Navigate } from "react-router-dom";
import { getSession } from "../utils/auth";

function ProtectedRoute({ children, allowedRole }) {

    const user = getSession();

    if (!user) {
        return <Navigate to="/" replace />;
    }

    if (allowedRole && user.role !== allowedRole) {
        const routes = {
            "Hotel Manager": "/manager/dashboard",
            "Storekeeper": "/storekeeper/dashboard",
            "Executive Chef": "/chef/dashboard",
            "Kitchen Staff": "/kitchen/dashboard",
            "Purchase Manager": "/purchase/dashboard"
        };

        return <Navigate to={routes[user.role] || "/"} replace />;
    }

    return children;
}

export default ProtectedRoute;
