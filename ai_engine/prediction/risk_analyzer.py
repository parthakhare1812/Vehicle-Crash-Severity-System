def calculate_risk_score(
    speed,
    fatigue,
    impact_force
):

    score = 0

    # Speed contribution
    if speed > 100:
        score += 40

    elif speed > 70:
        score += 25

    # Fatigue contribution
    if fatigue:
        score += 30

    # Impact contribution
    if impact_force > 80:
        score += 30

    elif impact_force > 50:
        score += 20

    return min(score, 100)