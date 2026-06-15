import React from "react";
import ReactDOM from "react-dom/client";

// ---------------------------------------------------------------
// THEME SWITCH — this is the "one line" your whole site theme
// depends on. Two complete, self-contained components live in
// ./App.Light.jsx and ./App.Dark.jsx — same content, different
// color palettes. Comment/uncomment the import you want:
// ---------------------------------------------------------------

import App from "./App.Light.jsx";
// import App from "./App.Dark.jsx";
import "./index.css" 

ReactDOM.createRoot(document.getElementById("root")).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);
