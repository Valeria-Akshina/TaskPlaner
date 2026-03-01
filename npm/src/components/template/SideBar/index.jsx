import React from "react";
import {
  NAVIGATION_ITEMS,
  BOTTOM_NAV_ITEMS,
} from "../../../constants/navigation";
import styles from "./Sidebar.module.css";

const Sidebar = () => {
  return (
    <aside className={styles.sidebar}>
      <nav className={styles.mainNav}>
        <ul className={styles.navList}>
          {NAVIGATION_ITEMS.map((item) => (
            <li key={item.id}>
              <a
                href={`#${item.id}`}
                className={`${styles.navItem} ${
                  item.isActive ? styles.active : ""
                }`}
              >
                {item.hasIndicator && <div className={styles.indicator} />}
                <span className={styles.icon}>{item.icon}</span>
                <span>{item.label}</span>
              </a>
            </li>
          ))}
        </ul>
      </nav>

      <nav className={styles.bottomNav}>
        <ul className={styles.navList}>
          {BOTTOM_NAV_ITEMS.map((item) => (
            <li key={item.id}>
              <a href={`#${item.id}`} className={styles.bottomNavItem}>
                <span>{item.label}</span>
                {item.hasDot && <div className={styles.dot} />}
              </a>
            </li>
          ))}
        </ul>
      </nav>
    </aside>
  );
};

export default Sidebar;
