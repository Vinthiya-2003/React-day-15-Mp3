import React from "react";
import ReactDOM from "react-dom/client";
import App from "./App";
import { TempUnitProvider } from "./context/TempUnitContext";

const root = ReactDOM.createRoot(document.getElementById("root"));
root.render(
  <TempUnitProvider>
    <App />
  </TempUnitProvider>
);
