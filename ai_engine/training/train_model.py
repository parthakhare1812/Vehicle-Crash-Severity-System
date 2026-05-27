import pandas as pd
import joblib
import os

from sklearn.model_selection import train_test_split
from sklearn.preprocessing import LabelEncoder
from sklearn.metrics import (
    accuracy_score,
    classification_report,
    confusion_matrix
)

from catboost import CatBoostClassifier


# ======================================================
# PROJECT PATHS
# ======================================================

BASE_DIR = os.path.dirname(
    os.path.dirname(os.path.abspath(__file__))
)

DATASET_PATH = os.path.join(
    BASE_DIR,
    "datasets",
    "accident_data.csv"
)

MODEL_PATH = os.path.join(
    BASE_DIR,
    "models",
    "crash_severity_model.pkl"
)

ENCODER_PATH = os.path.join(
    BASE_DIR,
    "models",
    "label_encoder.pkl"
)


# ======================================================
# LOAD DATASET
# ======================================================

print("\n====================================")
print("LOADING DATASET")
print("====================================\n")

df = pd.read_csv(DATASET_PATH)

print("Dataset Loaded Successfully")


# ======================================================
# CLEAN COLUMN NAMES
# ======================================================

df.columns = df.columns.str.strip()


# ======================================================
# SELECT BEST FEATURES
# ======================================================

selected_columns = [
    "Age_band_of_driver",
    "Sex_of_driver",
    "Educational_level",
    "Driving_experience",
    "Type_of_vehicle",
    "Road_surface_conditions",
    "Light_conditions",
    "Weather_conditions",
    "Type_of_collision",
    "Vehicle_movement",
    "Cause_of_accident",
    "Accident_severity"
]

df = df[selected_columns]


# ======================================================
# HANDLE MISSING VALUES
# ======================================================

df = df.fillna("Unknown")


# ======================================================
# REMOVE DUPLICATES
# ======================================================

df = df.drop_duplicates()


# ======================================================
# FEATURES & TARGET
# ======================================================

X = df.drop("Accident_severity", axis=1)

y_raw = df["Accident_severity"]


# ======================================================
# ENCODE TARGET LABELS
# ======================================================

label_encoder = LabelEncoder()

y = label_encoder.fit_transform(y_raw)


# ======================================================
# IDENTIFY CATEGORICAL FEATURES
# ======================================================

categorical_features = X.columns.tolist()

cat_feature_indices = [
    X.columns.get_loc(col)
    for col in categorical_features
]


# ======================================================
# TRAIN TEST SPLIT
# ======================================================

X_train, X_test, y_train, y_test = train_test_split(
    X,
    y,
    test_size=0.2,
    random_state=42,
    stratify=y
)


# ======================================================
# ADVANCED CATBOOST MODEL
# ======================================================

print("\n====================================")
print("TRAINING ADVANCED CATBOOST MODEL")
print("====================================\n")

model = CatBoostClassifier(
    iterations=1500,
    learning_rate=0.03,
    depth=10,
    loss_function="MultiClass",
    eval_metric="Accuracy",
    random_seed=42,
    verbose=100
)


# ======================================================
# TRAIN MODEL
# ======================================================

model.fit(
    X_train,
    y_train,
    cat_features=cat_feature_indices,
    eval_set=(X_test, y_test)
)

print("\nModel Training Completed")


# ======================================================
# PREDICTIONS
# ======================================================

predictions = model.predict(X_test)

predictions = predictions.flatten()


# ======================================================
# ACCURACY
# ======================================================

accuracy = accuracy_score(y_test, predictions)

print("\n====================================")
print(f"MODEL ACCURACY : {accuracy * 100:.2f}%")
print("====================================\n")


# ======================================================
# CLASSIFICATION REPORT
# ======================================================

print("\nClassification Report:\n")

print(
    classification_report(
        y_test,
        predictions
    )
)


# ======================================================
# CONFUSION MATRIX
# ======================================================

print("\nConfusion Matrix:\n")

print(
    confusion_matrix(
        y_test,
        predictions
    )
)


# ======================================================
# SAVE MODEL
# ======================================================

joblib.dump(
    model,
    MODEL_PATH
)

joblib.dump(
    label_encoder,
    ENCODER_PATH
)

print("\n====================================")
print("MODEL SAVED SUCCESSFULLY")
print("====================================")

print(f"\nModel Path:\n{MODEL_PATH}")

print(f"\nEncoder Path:\n{ENCODER_PATH}")