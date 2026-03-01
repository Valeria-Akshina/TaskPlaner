import React from "react";
import DashboardLayout from "./layouts/DashboardLayout";
import Dashboard from "./routes/Dashboard";
import "./assets/styles/globals.css";

function App() {
  return (
    <div className="App min-h-screen bg-gradient-to-br from-gray-50 to-gray-100">
      <DashboardLayout>
        <Dashboard />
      </DashboardLayout>
    </div>
  );
}

export default App;
