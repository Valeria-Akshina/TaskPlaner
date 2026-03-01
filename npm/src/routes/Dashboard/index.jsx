import React from "react";
import DashboardHeader from "../../modules/dashboard/components/DashboardHeader";
import DashboardGrid from "../../modules/dashboard/components/DashboardGrid";
import styles from "./Dashboard.module.css";

const Dashboard = () => {
  return (
    <div className={styles.dashboard}>
      <DashboardHeader />
      <DashboardGrid />
    </div>
  );
};

export default Dashboard;
