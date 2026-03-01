// src/index.js (или index.jsx)
import React from "react";
import ReactDOM from "react-dom/client"; // Для React 18 (createRoot)
import App from "./App"; // Импорт вашего главного компонента
import "./assets/styles/globals.css"; // Импорт глобальных стилей (если он не в App.jsx)

// Создаём root и рендерим App
const root = ReactDOM.createRoot(document.getElementById("root"));
root.render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);
