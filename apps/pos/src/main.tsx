import React from "react";
import ReactDOM from "react-dom/client";
import { ThemeProvider } from "@workspace/ui/components/theme-provider";
import { LocaleProvider } from "./i18n/provider";
import App from "./App";
import "./App.css";

ReactDOM.createRoot(document.getElementById("root") as HTMLElement).render(
  <React.StrictMode>
    <LocaleProvider>
      <ThemeProvider>
        <App />
      </ThemeProvider>
    </LocaleProvider>
  </React.StrictMode>,
);
