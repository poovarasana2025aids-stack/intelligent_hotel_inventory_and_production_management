import Login from "./pages/Login";
import { BrowserRouter,Routes,Route } from "react-router-dom";
import Register from './pages/auth/register';
import Alertsummary from './components/dashboard/alertsummary';
function App() {
  return (
    <>
    <BrowserRouter>
    <Routes>
      <Route path="/" element={<Login/>} />
      <Route path="/register" element={<Register/>} />
      <Route path="/alertsummary" element={<Alertsummary/>} />
      
      </Routes>
      </BrowserRouter>
  <Login />;
  </>
  );
}

export default App;