from fastapi import APIRouter, WebSocket

from app.sockets.socket_manager import (
    manager
)


# =====================================================
# ROUTER
# =====================================================

router = APIRouter()


# =====================================================
# WEBSOCKET ENDPOINT
# =====================================================

@router.websocket("/ws/live")

async def websocket_endpoint(
    websocket: WebSocket
):

    await manager.connect(
        websocket
    )

    try:

        while True:

            data = await websocket.receive_text()

            await manager.send_message(
                {
                    "type": "live_message",
                    "message": data
                }
            )

    except Exception:

        manager.disconnect(
            websocket
        )