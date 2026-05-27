from pydantic import BaseModel
from typing import Optional
from datetime import datetime


class IncidentModel(BaseModel):

    incident_type: str

    severity: str

    location: str

    confidence_score: float

    source: str

    timestamp: Optional[datetime] = datetime.utcnow()