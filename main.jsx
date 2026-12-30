import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import App from "./App.jsx";
import "./App.css";

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <App />
    <script async src="https://docs.opencv.org/4.x/opencv.js"></script>
    <script type="module" src="/main.jsx"></script>
  </StrictMode>,
);
