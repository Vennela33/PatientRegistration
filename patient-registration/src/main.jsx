import React from "react";
import ReactDOM from "react-dom/client";
import App from "./App";
import { FormProvider } from "./Context/FormContext";

import { BrowserRouter } from "react-router-dom";
import "./styles/global.scss";

ReactDOM.createRoot(
document.getElementById("root")
).render(
    <BrowserRouter>
    <FormProvider>
        <App/>
    </FormProvider>
    </BrowserRouter>
);