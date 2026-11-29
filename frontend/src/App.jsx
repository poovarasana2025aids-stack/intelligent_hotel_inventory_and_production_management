
import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import Login from "./pages/auth/Login";
import Register from "./pages/auth/Register";
import ManagerDashboard from "./pages/dashboards/ManagerDashboard";
import StorekeeperDashboard from "./pages/dashboards/StorekeeperDashboard";
import ChefDashboard from "./pages/dashboards/ChefDashboard";
import KitchenDashboard from "./pages/dashboards/KitchenDashboard";
import PurchaseDashboard from "./pages/dashboards/PurchaseDashboard";
import ProtectedRoute from "./components/ProtectedRoute";

function App() {

    return (

        <BrowserRouter>
          <Routes>
            <Route path="/" element={<Login />}/>
            <Route path="/register" element={<Register />} />
            <Route path="/manager/dashboard" element={
                        <ProtectedRoute allowedRole="Hotel Manager"><ManagerDashboard /></ProtectedRoute>}/>
            <Route path="/storekeeper/dashboard" element={
                        <ProtectedRoute allowedRole="Storekeeper"><StorekeeperDashboard /></ProtectedRoute>}/>
            <Route path="/chef/dashboard" element={
                        <ProtectedRoute allowedRole="Executive Chef"> <ChefDashboard /></ProtectedRoute>}/>
            <Route path="/kitchen/dashboard" element={
                        <ProtectedRoute allowedRole="Kitchen Staff"><KitchenDashboard /></ProtectedRoute>}/>
            <Route path="/purchase/dashboard" element={
                        <ProtectedRoute allowedRole="Purchase Manager"><PurchaseDashboard /></ProtectedRoute>}/>
            <Route path="*" element={<Navigate to="/" replace />}/>
          </Routes>
        </BrowserRouter>

    );
}

export default App;
