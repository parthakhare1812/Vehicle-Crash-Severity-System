// =====================================================
// ENTERPRISE REALTIME SOCKET LAYER
// =====================================================

import { toast } from "react-toastify";


// =====================================================
// SOCKET VARIABLES
// =====================================================

let socket = null;

let reconnectInterval = null;

let heartbeatInterval = null;

let reconnectAttempts = 0;

const MAX_RECONNECT_ATTEMPTS = 10;


// =====================================================
// BASE URL
// =====================================================

const SOCKET_URL =

    import.meta.env.VITE_SOCKET_URL ||

    "ws://127.0.0.1:8000/ws/realtime";


// =====================================================
// CREATE CONNECTION
// =====================================================

export const createSocketConnection = () => {

    // =============================================
    // PREVENT DUPLICATES
    // =============================================

    if (

        socket &&

        socket.readyState === WebSocket.OPEN
    ) {

        return socket;
    }

    try {

        // =========================================
        // TOKEN
        // =========================================

        const token =
            localStorage.getItem("token");

        const finalURL =

            `${SOCKET_URL}?token=${token}`;


        // =========================================
        // CREATE SOCKET
        // =========================================

        socket = new WebSocket(finalURL);


        // =========================================
        // OPEN
        // =========================================

        socket.onopen = () => {

            console.log(
                "Realtime infrastructure connected."
            );

            reconnectAttempts = 0;

            toast.success(
                "Realtime infrastructure connected."
            );

            startHeartbeat();
        };


        // =========================================
        // MESSAGE
        // =========================================

        socket.onmessage = (event) => {

            try {

                const data =
                    JSON.parse(event.data);

                console.log(
                    "Realtime Event:",
                    data
                );

                // =================================
                // CRITICAL ALERT
                // =================================

                if (

                    data?.type ===
                    "critical_alert"
                ) {

                    toast.error(

                        data?.message ||

                        "Critical threat detected."
                    );
                }

                // =================================
                // WARNING ALERT
                // =================================

                else if (

                    data?.type ===
                    "warning_alert"
                ) {

                    toast.warning(

                        data?.message ||

                        "Infrastructure warning."
                    );
                }

                // =================================
                // SUCCESS
                // =================================

                else if (

                    data?.type ===
                    "success"
                ) {

                    toast.success(

                        data?.message ||

                        "Operation successful."
                    );
                }

            } catch (err) {

                console.log(
                    "Socket message parse error:",
                    err
                );
            }
        };


        // =========================================
        // ERROR
        // =========================================

        socket.onerror = (error) => {

            console.log(
                "Socket infrastructure error:",
                error
            );

            toast.error(
                "Realtime infrastructure error."
            );
        };


        // =========================================
        // CLOSE
        // =========================================

        socket.onclose = (event) => {

            console.log(
                "Realtime infrastructure disconnected."
            );

            stopHeartbeat();

            // =====================================
            // AUTO RECONNECT
            // =====================================

            if (

                reconnectAttempts <
                MAX_RECONNECT_ATTEMPTS
            ) {

                reconnectSocket();
            }

            // =====================================
            // MAX ATTEMPTS
            // =====================================

            else {

                toast.error(

                    "Unable to reconnect realtime infrastructure."
                );
            }
        };


        return socket;

    } catch (err) {

        console.log(
            "Socket creation failed:",
            err
        );

        return null;
    }
};


// =====================================================
// RECONNECT
// =====================================================

export const reconnectSocket = () => {

    reconnectAttempts++;

    console.log(

        `Reconnect attempt ${reconnectAttempts}`
    );

    reconnectInterval = setTimeout(() => {

        createSocketConnection();

    }, 3000);
};


// =====================================================
// HEARTBEAT
// =====================================================

export const startHeartbeat = () => {

    stopHeartbeat();

    heartbeatInterval = setInterval(() => {

        if (

            socket &&

            socket.readyState === WebSocket.OPEN
        ) {

            socket.send(

                JSON.stringify({

                    type: "heartbeat",

                    timestamp:
                        new Date().toISOString()
                })
            );
        }

    }, 20000);
};


// =====================================================
// STOP HEARTBEAT
// =====================================================

export const stopHeartbeat = () => {

    if (heartbeatInterval) {

        clearInterval(
            heartbeatInterval
        );

        heartbeatInterval = null;
    }
};


// =====================================================
// SEND MESSAGE
// =====================================================

export const sendSocketMessage = (data) => {

    if (

        socket &&

        socket.readyState === WebSocket.OPEN
    ) {

        socket.send(

            JSON.stringify(data)
        );

    } else {

        console.log(
            "Socket not connected."
        );
    }
};


// =====================================================
// CLOSE CONNECTION
// =====================================================

export const closeSocketConnection = () => {

    stopHeartbeat();

    if (reconnectInterval) {

        clearTimeout(
            reconnectInterval
        );
    }

    if (socket) {

        socket.close();

        socket = null;
    }
};


// =====================================================
// GET SOCKET
// =====================================================

export const getSocket = () => {

    return socket;
};


// =====================================================
// SOCKET STATUS
// =====================================================

export const getSocketStatus = () => {

    if (!socket) {

        return "DISCONNECTED";
    }

    switch (socket.readyState) {

        case WebSocket.CONNECTING:

            return "CONNECTING";

        case WebSocket.OPEN:

            return "CONNECTED";

        case WebSocket.CLOSING:

            return "CLOSING";

        case WebSocket.CLOSED:

            return "DISCONNECTED";

        default:

            return "UNKNOWN";
    }
};


// =====================================================
// ENTERPRISE MONITORING
// =====================================================

export const subscribeToInfrastructure = () => {

    sendSocketMessage({

        type: "subscribe",

        channel: "infrastructure"
    });
};


export const subscribeToAlerts = () => {

    sendSocketMessage({

        type: "subscribe",

        channel: "alerts"
    });
};


export const subscribeToAIAnalytics = () => {

    sendSocketMessage({

        type: "subscribe",

        channel: "ai_analytics"
    });
};


export const subscribeToEmergency = () => {

    sendSocketMessage({

        type: "subscribe",

        channel: "emergency"
    });
};


// =====================================================
// EXPORT DEFAULT
// =====================================================

export default {

    createSocketConnection,

    reconnectSocket,

    closeSocketConnection,

    sendSocketMessage,

    getSocket,

    getSocketStatus,

    subscribeToInfrastructure,

    subscribeToAlerts,

    subscribeToAIAnalytics,

    subscribeToEmergency
};