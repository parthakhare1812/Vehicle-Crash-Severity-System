from fastapi import WebSocket
import json
import logging


logging.basicConfig(

    level=logging.INFO,

    format="%(asctime)s | %(levelname)s | %(message)s"
)

logger = logging.getLogger(__name__)


class ConnectionManager:

    def __init__(self):

        self.active_connections = []


    async def connect(
        self,
        websocket: WebSocket
    ):

        await websocket.accept()

        self.active_connections.append(
            websocket
        )

        logger.info(

            f"WebSocket Connected | Total: {len(self.active_connections)}"
        )


    def disconnect(
        self,
        websocket: WebSocket
    ):

        if websocket in self.active_connections:

            self.active_connections.remove(
                websocket
            )

        logger.info(

            f"WebSocket Disconnected | Total: {len(self.active_connections)}"
        )


    async def broadcast(
        self,
        message: dict
    ):

        disconnected = []

        for connection in self.active_connections:

            try:

                await connection.send_text(

                    json.dumps(message)
                )

            except:

                disconnected.append(
                    connection
                )

        for client in disconnected:

            self.disconnect(client)


manager = ConnectionManager()