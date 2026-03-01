import React, { useState } from "react";
import Header from "../../components/template/Header";
import Sidebar from "../../components/template/Sidebar";
import styles from "./DashboardLayout.module.css";

const DashboardLayout = ({ children }) => {
  const [sidebarOpen, setSidebarOpen] = useState(true);

  return (
    <div className={styles.layout}>
      <Header />
      <div className={styles.mainContainer}>
        <button
          onClick={() => setSidebarOpen(!sidebarOpen)}
          className={styles.mobileToggle}
        >
          <svg
            className={styles.menuIcon}
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M4 6h16M4 12h16M4 18h16"
            />
          </svg>
        </button>

        <div
          className={`${styles.sidebarWrapper} ${
            sidebarOpen ? styles.open : ""
          }`}
        >
          <Sidebar />
        </div>

        {sidebarOpen && (
          <div
            className={styles.overlay}
            onClick={() => setSidebarOpen(false)}
          />
        )}

        <main className={styles.main}>{children}</main>
      </div>
    </div>
  );
};

export default DashboardLayout;
