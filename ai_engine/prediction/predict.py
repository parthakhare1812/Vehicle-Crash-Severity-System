from severity_predictor import predict_severity
from risk_analyzer import calculate_risk_score


def predict_crash(data):

    severity = predict_severity(data)

    risk_score = calculate_risk_score(
        data["speed"],
        data["driver_fatigue"],
        data["impact_force"]
    )

    return {
        "severity": severity,
        "risk_score": risk_score
    }