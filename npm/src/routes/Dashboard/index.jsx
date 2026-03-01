import React from "react";
import DashboardHeader from "../../modules/dashboard/componrents/DashboardHeader";
import DashboardGrid from "../../modules/dashboard/componrents/DashboardGrid";

const Dashboard = () => {
  return (
    <div className="p-8">
      <DashboardHeader />
      <DashboardGrid />
    </div>
  );
};

export default Dashboard;
