from sklearn.preprocessing import LabelEncoder


def encode_features(df):

    categorical_columns = [
        "weather",
        "road_condition",
        "traffic_density"
    ]

    encoder = LabelEncoder()

    for col in categorical_columns:
        df[col] = encoder.fit_transform(df[col])

    return df