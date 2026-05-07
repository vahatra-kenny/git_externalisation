import { BrowserRouter, Routes, Route } from "react-router-dom";
import Login from "./pages/Login";
import Register from "./pages/Register";
import Dashboard from "./pages/Dashboard";
import ClientsPage from "./pages/ClientsPage";
import ServicesPage from "./pages/ServicesPage";
import Demandes from "./pages/Demandes";
import PaiementPage from "./pages/PaiementPage";
function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Login />} />
        <Route path="/register" element={<Register />} />
        <Route path="/dashboard" element={<Dashboard />} />
        <Route path="/clients" element={<ClientsPage />} />
        <Route path="/service" element={<ServicesPage />} />
        <Route path="/demande" element={<Demandes />} />
        <Route path="/paiements" element={<PaiementPage />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
