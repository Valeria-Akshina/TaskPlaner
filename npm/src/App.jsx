import React from "react";
import DashboardLayout from "./layouts/DashboardLayout";
import Dashboard from "./routes/Dashboard";
import "./assets/styles/globals.css";
import styles from "./App.module.css";

function App() {
  return (
    <div className={styles.app}>
      <DashboardLayout>
        <Dashboard />
      </DashboardLayout>
    </div>
  );
}

export default App;
