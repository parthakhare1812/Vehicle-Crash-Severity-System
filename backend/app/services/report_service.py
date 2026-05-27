from reportlab.platypus import (

    SimpleDocTemplate,

    Paragraph,

    Spacer
)

from reportlab.lib.styles import (
    getSampleStyleSheet
)

from reportlab.lib.pagesizes import letter

from datetime import datetime

import os


# =====================================================
# GENERATE INCIDENT PDF REPORT
# =====================================================

def generate_incident_report(
    incident: dict
):

    # =============================================
    # CREATE REPORT DIRECTORY
    # =============================================

    report_dir = "reports"

    os.makedirs(

        report_dir,

        exist_ok=True
    )

    # =============================================
    # FILE NAME
    # =============================================

    filename = (

        f"incident_report_"

        f"{datetime.utcnow().timestamp()}.pdf"
    )

    file_path = os.path.join(

        report_dir,

        filename
    )

    # =============================================
    # PDF DOCUMENT
    # =============================================

    doc = SimpleDocTemplate(

        file_path,

        pagesize=letter
    )

    styles = getSampleStyleSheet()

    elements = []


    # =============================================
    # TITLE
    # =============================================

    title = Paragraph(

        "Smart Road Safety AI Report",

        styles["Title"]
    )

    elements.append(title)

    elements.append(
        Spacer(1, 20)
    )


    # =============================================
    # INCIDENT DETAILS
    # =============================================

    fields = [

        ("Incident Type",
         incident.get(
            "incident_type",
            "N/A"
         )),

        ("Severity",
         incident.get(
            "severity",
            "N/A"
         )),

        ("Location",
         incident.get(
            "location",
            "N/A"
         )),

        ("Confidence Score",
         str(
            incident.get(
                "confidence_score",
                "N/A"
            )
         )),

        ("Source",
         incident.get(
            "source",
            "N/A"
         )),

        ("Timestamp",
         str(
            incident.get(
                "timestamp",
                datetime.utcnow()
            )
         ))
    ]


    # =============================================
    # ADD PARAGRAPHS
    # =============================================

    for label, value in fields:

        paragraph = Paragraph(

            f"<b>{label}:</b> {value}",

            styles["BodyText"]
        )

        elements.append(
            paragraph
        )

        elements.append(
            Spacer(1, 12)
        )


    # =============================================
    # AI ANALYSIS SECTION
    # =============================================

    analysis = Paragraph(

        """
        <b>AI Analysis:</b><br/>
        The AI engine detected a potentially dangerous
        transportation event using advanced computer
        vision and machine learning algorithms.
        Emergency severity was automatically classified
        and realtime alerts were generated.
        """,

        styles["BodyText"]
    )

    elements.append(
        analysis
    )


    # =============================================
    # BUILD PDF
    # =============================================

    doc.build(elements)

    return file_path