import React from "react";
import {
  NAVIGATION_ITEMS,
  BOTTOM_NAV_ITEMS,
} from "../../../constants/navigation";

const Sidebar = () => {
  return (
    <aside className="w-64 purple-gradient text-white flex flex-col h-full">
      {/* Main Navigation */}
      <nav className="flex-1 pt-8">
        <ul className="space-y-1">
          {NAVIGATION_ITEMS.map((item) => (
            <li key={item.id}>
              <a
                href={`#${item.id}`}
                className={`flex items-center gap-3 px-6 py-3 transition-all hover:bg-white/10 ${
                  item.isActive ? "bg-white/20 font-bold" : ""
                }`}
              >
                {item.hasIndicator && (
                  <div className="w-1 h-8 bg-white rounded-r-full absolute left-0" />
                )}
                <span className="text-xl">{item.icon}</span>
                <span>{item.label}</span>
              </a>
            </li>
          ))}
        </ul>
      </nav>

      {/* Bottom Navigation */}
      <nav className="pb-8">
        <ul className="space-y-1">
          {BOTTOM_NAV_ITEMS.map((item) => (
            <li key={item.id}>
              <a
                href={`#${item.id}`}
                className="flex items-center justify-between px-6 py-3 transition-all hover:bg-white/10"
              >
                <span className="text-sm">{item.label}</span>
                {item.hasDot && (
                  <div className="w-2 h-2 bg-white rounded-full" />
                )}
              </a>
            </li>
          ))}
        </ul>
      </nav>
    </aside>
  );
};

export default Sidebar;
