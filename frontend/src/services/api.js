import axios from "axios";


// =====================================================
// BASE URL
// =====================================================

const BASE_URL =

    import.meta.env.VITE_API_URL ||

    "http://127.0.0.1:8000/api";


// =====================================================
// AXIOS INSTANCE
// =====================================================

const API = axios.create({

    baseURL: BASE_URL,

    timeout: 20000,

    headers: {

        "Content-Type":
            "application/json"
    }
});


// =====================================================
// REQUEST INTERCEPTOR
// =====================================================

API.interceptors.request.use(

    (config) => {

        const token =
            localStorage.getItem("token");

        if (token) {

            config.headers.Authorization =
                `Bearer ${token}`;
        }

        return config;
    },

    (error) => Promise.reject(error)
);


// =====================================================
// RESPONSE INTERCEPTOR
// =====================================================

API.interceptors.response.use(

    (response) => response,

    (error) => {

        // =============================================
        // AUTO LOGOUT
        // =============================================

        if (

            error?.response?.status === 401
        ) {

            localStorage.removeItem("token");

            window.location.href = "/";
        }

        return Promise.reject(error);
    }
);


// =====================================================
// AUTH APIs
// =====================================================

export const loginUser = (data) =>

    API.post(
        "/auth/login",
        data
    );


export const registerUser = (data) =>

    API.post(
        "/auth/register",
        data
    );


export const logoutUser = () => {

    localStorage.removeItem("token");
};


export const getCurrentUser = () =>

    API.get(
        "/auth/me"
    );


// =====================================================
// DASHBOARD APIs
// =====================================================

export const getDashboardStats = () =>

    API.get(
        "/dashboard/stats"
    );


export const getEnterpriseOverview = () =>

    API.get(
        "/dashboard/overview"
    );


export const getRealtimeOverview = () =>

    API.get(
        "/dashboard/realtime"
    );


export const getDashboardActivity = () =>

    API.get(
        "/dashboard/activity"
    );


// =====================================================
// ANALYTICS APIs
// =====================================================

export const getAnalytics = () =>

    API.get(
        "/analytics"
    );


export const getAnalyticsReports = () =>

    API.get(
        "/analytics/reports"
    );


export const getCrashAnalytics = () =>

    API.get(
        "/analytics/crashes"
    );


export const getTrafficAnalytics = () =>

    API.get(
        "/analytics/traffic"
    );


export const getAIAnalytics = () =>

    API.get(
        "/analytics/ai"
    );


export const getPredictiveAI = () =>

    API.get(
        "/analytics/predictive-ai"
    );


export const getInfrastructureAnalytics = () =>

    API.get(
        "/analytics/infrastructure"
    );


// =====================================================
// REALTIME APIs
// =====================================================

export const getRealtimeData = () =>

    API.get(
        "/realtime"
    );


export const getRealtimeThreats = () =>

    API.get(
        "/realtime/threats"
    );


export const getRealtimeInfrastructure = () =>

    API.get(
        "/realtime/infrastructure"
    );


export const getEmergencyFeed = () =>

    API.get(
        "/realtime/emergency-feed"
    );


export const getRealtimeAlerts = () =>

    API.get(
        "/realtime/alerts"
    );


// =====================================================
// ALERT APIs
// =====================================================

export const getAlerts = () =>

    API.get(
        "/alerts"
    );


export const getCriticalAlerts = () =>

    API.get(
        "/alerts/critical"
    );


export const getAlertHistory = () =>

    API.get(
        "/alerts/history"
    );


// =====================================================
// VEHICLE APIs
// =====================================================

export const getVehicles = () =>

    API.get(
        "/vehicles"
    );


export const getVehicleById = (id) =>

    API.get(
        `/vehicles/${id}`
    );


export const getVehicleAlerts = () =>

    API.get(
        "/vehicles/alerts"
    );


export const getVehiclePredictions = () =>

    API.get(
        "/vehicles/predictions"
    );


export const getVehicleTracking = () =>

    API.get(
        "/vehicles/tracking"
    );


// =====================================================
// SECURITY APIs
// =====================================================

export const getSecurityLogs = () =>

    API.get(
        "/security/logs"
    );


export const getThreatReports = () =>

    API.get(
        "/security/threats"
    );


export const getFirewallStatus = () =>

    API.get(
        "/security/firewall"
    );


export const getSecurityAnalytics = () =>

    API.get(
        "/security/analytics"
    );


export const getSecurityStatus = () =>

    API.get(
        "/security/status"
    );


// =====================================================
// MODULE APIs
// =====================================================

export const getModules = () =>

    API.get(
        "/modules"
    );


export const getModuleStatus = () =>

    API.get(
        "/modules/status"
    );


export const activateModule = (id) =>

    API.post(
        `/modules/${id}/activate`
    );


export const deactivateModule = (id) =>

    API.post(
        `/modules/${id}/deactivate`
    );


// =====================================================
// SETTINGS APIs
// =====================================================

export const getSettings = () =>

    API.get(
        "/settings"
    );


export const updateSettings = (data) =>

    API.put(
        "/settings",
        data
    );


export const resetSettings = () =>

    API.post(
        "/settings/reset"
    );


// =====================================================
// CAMERA APIs
// =====================================================

export const getCameraFeeds = () =>

    API.get(
        "/cameras"
    );


export const getCameraStatus = () =>

    API.get(
        "/cameras/status"
    );


export const getSurveillanceFeeds = () =>

    API.get(
        "/surveillance/feeds"
    );


export const getSurveillanceStatus = () =>

    API.get(
        "/surveillance/status"
    );


// =====================================================
// EMERGENCY APIs
// =====================================================

export const sendEmergencyAlert = (data) =>

    API.post(
        "/emergency/broadcast",
        data
    );


export const getEmergencyStatus = () =>

    API.get(
        "/emergency/status"
    );


export const getEmergencyInfrastructure = () =>

    API.get(
        "/emergency/infrastructure"
    );


// =====================================================
// AI APIs
// =====================================================

export const getAIModels = () =>

    API.get(
        "/ai/models"
    );


export const getAIInfrastructure = () =>

    API.get(
        "/ai/infrastructure"
    );


export const getAIThreatDetection = () =>

    API.get(
        "/ai/threat-detection"
    );


export const getAIStatus = () =>

    API.get(
        "/ai/status"
    );


// =====================================================
// ENTERPRISE APIs
// =====================================================

export const getEnterpriseStats = () =>

    API.get(
        "/enterprise/stats"
    );


export const getEnterpriseHealth = () =>

    API.get(
        "/enterprise/health"
    );


export const getEnterpriseInfrastructure = () =>

    API.get(
        "/enterprise/infrastructure"
    );


// =====================================================
// SYSTEM APIs
// =====================================================

export const getSystemHealth = () =>

    API.get(
        "/system/health"
    );


export const getInfrastructureStatus = () =>

    API.get(
        "/system/infrastructure"
    );


export const getSystemLogs = () =>

    API.get(
        "/system/logs"
    );


// =====================================================
// FILE UPLOAD APIs
// =====================================================

export const uploadCrashImage = (formData) =>

    API.post(

        "/upload/crash-image",

        formData,

        {

            headers: {

                "Content-Type":
                    "multipart/form-data"
            }
        }
    );


export const uploadVehicleVideo = (formData) =>

    API.post(

        "/upload/video",

        formData,

        {

            headers: {

                "Content-Type":
                    "multipart/form-data"
            }
        }
    );


// =====================================================
// GENERIC HELPERS
// =====================================================

export const genericGET = (url) =>

    API.get(url);


export const genericPOST = (

    url,
    data

) =>

    API.post(
        url,
        data
    );


export const genericPUT = (

    url,
    data

) =>

    API.put(
        url,
        data
    );


export const genericDELETE = (url) =>

    API.delete(url);


// =====================================================
// DEFAULT EXPORT
// =====================================================

export default API;