import React from "react";

const Button = ({ children, variant = "default", onClick, className = "" }) => {
  const variants = {
    default: "bg-white hover:bg-gray-50 text-gray-700",
    primary: "bg-purple-500 hover:bg-purple-600 text-white",
  };

  return (
    <button
      onClick={onClick}
      className={`px-4 py-2 rounded-lg font-medium transition-all duration-200 flex items-center gap-2 ${variants[variant]} ${className}`}
    >
      {children}
    </button>
  );
};

export default Button;
