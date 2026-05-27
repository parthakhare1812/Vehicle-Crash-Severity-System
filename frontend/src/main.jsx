import React from "react";

import ReactDOM from "react-dom/client";

import { BrowserRouter } from "react-router-dom";

import { ToastContainer } from "react-toastify";


// =====================================================
// GLOBAL STYLES
// =====================================================

import "./index.css";

import "react-toastify/dist/ReactToastify.css";


// =====================================================
// APP
// =====================================================

import App from "./App";


// =====================================================
// ROOT
// =====================================================

ReactDOM.createRoot(

    document.getElementById("root")

).render(

    <React.StrictMode>

        <BrowserRouter>

            <App />

            {/* =====================================
                TOASTS
            ====================================== */}

            <ToastContainer

                position="top-right"

                autoClose={3000}

                hideProgressBar={false}

                newestOnTop

                closeOnClick

                pauseOnHover

                draggable

                theme="dark"
            />

        </BrowserRouter>

    </React.StrictMode>
);