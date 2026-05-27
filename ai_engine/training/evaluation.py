from sklearn.metrics import (
    classification_report,
    confusion_matrix
)


def evaluate_model(y_test, predictions):

    print(confusion_matrix(y_test, predictions))

    print(classification_report(y_test, predictions))