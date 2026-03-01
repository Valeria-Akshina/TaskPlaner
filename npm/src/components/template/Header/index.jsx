import React from "react";
import Button from "../../../ui/Button";

const Header = () => {
  return (
    <header className="bg-white/80 backdrop-blur-sm px-8 py-6 flex items-center justify-between">
      <div className="flex-1">
        <h1 className="text-4xl font-black text-gray-900 mb-2">
          Web Dashboard UI
        </h1>
        <p className="text-gray-600 text-sm">
          Free template to practice design skills
        </p>
      </div>

      <div className="flex items-center gap-4">
        <div className="flex items-center gap-3">
          <span className="text-sm text-gray-600">Designed by Tori Gubin</span>
          <div className="w-10 h-10 rounded-full bg-gradient-to-br from-purple-400 to-purple-600 flex items-center justify-center text-white font-semibold">
            TG
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;
