from fastapi import WebSocket
from fastapi import WebSocketDisconnect

from app.utils.logger import logger


# =====================================================
# CONNECTION MANAGER
# =====================================================

class ConnectionManager:

    def __init__(self):

        self.active_connections = []


    # =================================================
    # CONNECT CLIENT
    # =================================================

    async def connect(
        self,
        websocket: WebSocket
    ):

        await websocket.accept()

        self.active_connections.append(
            websocket
        )

        logger.info(
            "New WebSocket client connected"
        )


    # =================================================
    # DISCONNECT CLIENT
    # =================================================

    def disconnect(
        self,
        websocket: WebSocket
    ):

        self.active_connections.remove(
            websocket
        )

        logger.warning(
            "WebSocket client disconnected"
        )


    # =================================================
    # SEND MESSAGE TO SINGLE CLIENT
    # =================================================

    async def send_personal_message(
        self,
        message: dict,
        websocket: WebSocket
    ):

        await websocket.send_json(
            message
        )


    # =================================================
    # BROADCAST TO ALL CLIENTS
    # =================================================

    async def send_message(
        self,
        message: dict
    ):

        disconnected_clients = []

        for connection in self.active_connections:

            try:

                await connection.send_json(
                    message
                )

            except Exception as e:

                logger.error(
                    f"WebSocket Send Error : {str(e)}"
                )

                disconnected_clients.append(
                    connection
                )

        # =============================================
        # CLEAN DISCONNECTED CLIENTS
        # =============================================

        for client in disconnected_clients:

            self.disconnect(client)


# =====================================================
# GLOBAL SOCKET MANAGER
# =====================================================

manager = ConnectionManager()


# =====================================================
# WEBSOCKET ENDPOINT
# =====================================================

async def websocket_endpoint(
    websocket: WebSocket
):

    await manager.connect(
        websocket
    )

    try:

        while True:

            # =========================================
            # RECEIVE CLIENT MESSAGE
            # =========================================

            data = await websocket.receive_text()

            logger.info(
                f"WebSocket Message Received : {data}"
            )

            # =========================================
            # OPTIONAL ECHO RESPONSE
            # =========================================

            await manager.send_personal_message(
                {
                    "type": "heartbeat",
                    "message": "Connection Active"
                },
                websocket
            )

    except WebSocketDisconnect:

        manager.disconnect(
            websocket
        )

        logger.warning(
            "WebSocket Client Disconnected"
        )

    except Exception as e:

        logger.error(
            f"WebSocket Endpoint Error : {str(e)}"
        )

        manager.disconnect(
            websocket
        )