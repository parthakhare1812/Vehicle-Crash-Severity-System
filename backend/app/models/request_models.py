from pydantic import BaseModel, EmailStr, Field
from typing import Literal


# =====================================================
# REGISTER REQUEST
# =====================================================

class RegisterRequest(BaseModel):

    name: str = Field(
        min_length=3,
        max_length=50
    )

    email: EmailStr

    password: str = Field(
        min_length=6,
        max_length=50
    )


# =====================================================
# LOGIN REQUEST
# =====================================================

class LoginRequest(BaseModel):

    email: EmailStr

    password: str = Field(
        min_length=6
    )


# =====================================================
# PREDICTION REQUEST
# =====================================================

class PredictionRequest(BaseModel):

    Age_band_of_driver: str

    Sex_of_driver: Literal[
        "Male",
        "Female"
    ]

    Educational_level: str

    Driving_experience: str

    Type_of_vehicle: str

    Road_surface_conditions: Literal[
        "Dry",
        "Wet",
        "Snow",
        "Flood"
    ]

    Light_conditions: str

    Weather_conditions: Literal[
        "Normal",
        "Rainy",
        "Fog",
        "Windy",
        "Cloudy"
    ]

    Type_of_collision: str

    Vehicle_movement: str

    Cause_of_accident: str