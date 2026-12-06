import React from "react";
import ReactDOM from "react-dom/client";
import { ThemeProvider } from "@workspace/ui/components/theme-provider";
import App from "./App";
import "./App.css";

ReactDOM.createRoot(document.getElementById("root") as HTMLElement).render(
  <React.StrictMode>
    <ThemeProvider>
      <App />
    </ThemeProvider>
  </React.StrictMode>,
);
