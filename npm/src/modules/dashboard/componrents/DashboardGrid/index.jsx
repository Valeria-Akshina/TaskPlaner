import React from "react";
import Card from "../../../../ui/Card";
import { DASHBOARD_CARDS } from "../../constants/cards";

const DashboardGrid = () => {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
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
