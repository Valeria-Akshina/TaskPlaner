import React from "react";
import styles from "./Header.module.css";

const Header = () => {
  return (
    <header className={styles.header}>
      <div className={styles.content}>
        <h1 className={styles.title}>Web Dashboard UI</h1>
        <p className={styles.subtitle}>
          Free template to practice design skills
        </p>
      </div>

      <div className={styles.userSection}>
        <span className={styles.userName}>Designed by Tori Gubin</span>
        <div className={styles.avatar}>TG</div>
      </div>
    </header>
  );
};

export default Header;
