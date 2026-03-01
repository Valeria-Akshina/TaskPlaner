import React from "react";
import Card from "../../../../ui/Card";
import { DASHBOARD_CARDS } from "../../constants/cards";
import styles from "./DashboardGrid.module.css";

const DashboardGrid = () => {
  return (
    <div className={styles.grid}>
      {DASHBOARD_CARDS.map((card) => (
        <Card
          key={card.id}
          title={card.title}
          content={card.content}
          hasDot={card.hasDot}
        />
      ))}
    </div>
  );
};

export default DashboardGrid;
