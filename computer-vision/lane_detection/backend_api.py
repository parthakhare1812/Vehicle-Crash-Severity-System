import requests


# =====================================================
# BACKEND URL
# =====================================================

BACKEND_URL = (
    "http://127.0.0.1:8000"
)


# =====================================================
# LOGIN TOKEN
# =====================================================

TOKEN = "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJlbWFpbCI6InBhcnRoYUBnbWFpbC5jb20iLCJleHAiOjE3Nzk4Mjc3NTR9.hJON1NeXnnJQ7goBSdDsL5uMES904aMY2kS1mH5RhAs"


# =====================================================
# SEND PREDICTION TO BACKEND
# =====================================================

def send_accident_alert(
    severity
):

    try:

        headers = {
            "Authorization": f"Bearer {TOKEN}"
        }

        payload = {
            "Age_band_of_driver": "18-30",
            "Sex_of_driver": "Male",
            "Educational_level": "High school",
            "Driving_experience": "1-2yr",
            "Type_of_vehicle": "Automobile",
            "Road_surface_conditions": "Dry",
            "Light_conditions": "Daylight",
            "Weather_conditions": "Normal",
            "Type_of_collision": "Vehicle with vehicle collision",
            "Vehicle_movement": "Going straight",
            "Cause_of_accident": severity
        }

        response = requests.post(
            f"{BACKEND_URL}/api/prediction/predict",
            json=payload,
            headers=headers
        )

        print("\nBackend Response:")
        print(response.json())

    except Exception as e:

        print(
            f"Backend API Error : {str(e)}"
        )