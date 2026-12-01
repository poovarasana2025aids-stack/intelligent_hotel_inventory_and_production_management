import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import Login from "./pages/auth/login";
import Register from "./pages/auth/register";
import ManagerDashboard from "./pages/dashboards/managerdashboard";
import StorekeeperDashboard from "./pages/dashboards/storekeeperdashboard";
import ChefDashboard from "./pages/dashboards/chefdashboard";
import KitchenDashboard from "./pages/dashboards/kitchendashboard";
import PurchaseDashboard from "./pages/dashboards/purchasedashboard";

function App(){

    return (
    <BrowserRouter>
          <Routes>
            <Route path="/" element={<Login />}/>
            <Route path="/register" element={<Register />} />
            <Route path="/managerdashboard" element={<ManagerDashboard/>}/>
            <Route path="/storekeeper/dashboard" element={<StorekeeperDashboard/>}/>
            <Route path="/chefdashboard" element={<ChefDashboard/>}/>
            <Route path="/kitchendashboard" element={<KitchenDashboard/>}/>
            <Route path="/purchasedashboard" element={<PurchaseDashboard/>}/>
          </Routes>
        </BrowserRouter>
      );
}

export default App;
