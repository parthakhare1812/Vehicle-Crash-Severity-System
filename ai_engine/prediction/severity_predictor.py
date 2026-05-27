import joblib
import pandas as pd


model = joblib.load("../models/crash_severity_model.pkl")


def predict_severity(data):

    input_data = pd.DataFrame([data])

    prediction = model.predict(input_data)

    return prediction[0]