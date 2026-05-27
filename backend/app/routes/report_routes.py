from fastapi import APIRouter
from fastapi.responses import FileResponse

from app.services.incident_service import (
    get_all_incidents
)

from app.services.report_service import (
    generate_incident_report
)


router = APIRouter()


# =====================================================
# GENERATE LATEST INCIDENT REPORT
# =====================================================

@router.get("/latest")

async def generate_latest_report():

    incidents = await get_all_incidents()

    if not incidents:

        return {

            "success": False,

            "message":
                "No incidents available"
        }

    latest_incident = incidents[0]

    report_path = generate_incident_report(

        latest_incident
    )

    return FileResponse(

        path=report_path,

        filename="incident_report.pdf",

        media_type="application/pdf"
    )