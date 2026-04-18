import React from "react";
import Navbar from "./components/Navbar";
import Dashboard from "./pages/Dashboard";
import Home from "./pages/Home";
import { Route, Routes } from "react-router-dom";
import Community from "./pages/Community";
import Reports from "./pages/Reports";
import AddIncome from "./pages/AddIncome";
import Login from "./pages/Login";
import Register from "./pages/Register";
const App = () => {
  return (
    <div>
      <Navbar></Navbar>

      <div className="pt-13">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/community" element={<Community />} />
          <Route path="/reports" element={<Reports />} />
          <Route path="/add-income" element={<AddIncome />} />
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />
        </Routes>
      </div>
    </div>
  );
};

export default App;
