import React from "react";
import Button from "../../../../ui/Button";
import styles from "./DashboardHeader.module.css";

const DashboardHeader = () => {
  return (
    <div className={styles.header}>
      <div className={styles.leftSection}>
        <Button variant="primary">
          <span>📌</span> Pin
        </Button>
      </div>

      <div className={styles.rightSection}>
        <button className={styles.iconButton}>
          <svg
            className={styles.icon}
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"
            />
          </svg>
        </button>
        <button className={styles.iconButton}>
          <svg
            className={styles.icon}
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z"
            />
          </svg>
        </button>
      </div>
    </div>
  );
};

export default DashboardHeader;
