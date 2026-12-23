import React from "react";
import ReactDOM from "react-dom/client";
import { HashRouter } from "react-router-dom";
import AuthGate from "./AuthGate.jsx";
import "./styles.css";
ReactDOM.createRoot(document.getElementById("root")).render(
<React.StrictMode>
<HashRouter>
<AuthGate />
</HashRouter>
</React.StrictMode>
);

import { startReminders } from "./reminders";
startReminders();
