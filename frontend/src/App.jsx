import {

    Routes,
    Route,
    Navigate

} from "react-router-dom";


// =====================================================
// PAGES
// =====================================================

import Login from "./pages/Login";

import Dashboard from "./pages/Dashboard";

import Analytics from "./pages/Analytics";

import Vehicles from "./pages/Vehicles";

import Modules from "./pages/Modules";

import RealtimeMonitor from "./pages/RealtimeMonitor";

import Security from "./pages/Security";

import Emergency from "./pages/Emergency";

import Settings from "./pages/Settings";


// =====================================================
// COMPONENTS
// =====================================================

import ErrorBoundary from "./components/ErrorBoundary";


// =====================================================
// APP
// =====================================================

export default function App() {

    return (

        <ErrorBoundary>

            <Routes>

                {/* =====================================
                    AUTH
                ====================================== */}

                <Route

                    path="/"

                    element={<Login />}
                />


                {/* =====================================
                    DASHBOARD
                ====================================== */}

                <Route

                    path="/dashboard"

                    element={<Dashboard />}
                />


                {/* =====================================
                    ANALYTICS
                ====================================== */}

                <Route

                    path="/analytics"

                    element={<Analytics />}
                />


                {/* =====================================
                    VEHICLES
                ====================================== */}

                <Route

                    path="/vehicles"

                    element={<Vehicles />}
                />


                {/* =====================================
                    MODULES
                ====================================== */}

                <Route

                    path="/modules"

                    element={<Modules />}
                />


                {/* =====================================
                    REALTIME
                ====================================== */}

                <Route

                    path="/realtime"

                    element={<RealtimeMonitor />}
                />


                {/* =====================================
                    SECURITY
                ====================================== */}

                <Route

                    path="/security"

                    element={<Security />}
                />


                {/* =====================================
                    EMERGENCY
                ====================================== */}

                <Route

                    path="/emergency"

                    element={<Emergency />}
                />


                {/* =====================================
                    SETTINGS
                ====================================== */}

                <Route

                    path="/settings"

                    element={<Settings />}
                />


                {/* =====================================
                    FALLBACK
                ====================================== */}

                <Route

                    path="*"

                    element={

                        <Navigate
                            to="/dashboard"
                            replace
                        />
                    }
                />

            </Routes>

        </ErrorBoundary>
    );
}