import pandas as pd


def load_data(path):
    df = pd.read_csv(path)
    return df


def clean_data(df):

    # Remove duplicates
    df = df.drop_duplicates()

    # Remove missing values
    df = df.dropna()

    return df


def preprocess_pipeline(path):

    df = load_data(path)

    df = clean_data(df)

    return df