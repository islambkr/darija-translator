import requests


class TranslatorError(Exception):
    """The REST service could not translate the text."""


class TranslatorClient:
    """Calls the translate() method of the TranslatorResource REST endpoint."""

    URL = "http://localhost:8080/translator-rest-service/restapi/translator/translate"

    def __init__(self, username, password):
        self.username = username
        self.password = password

    def translate(self, text):
        response = requests.post(
            self.URL,
            json={"text": text},
            auth=(self.username, self.password),  # basic authentication
            timeout=150,
        )

        if response.status_code == 401:
            raise TranslatorError("Wrong username or password.")

        if not response.ok:
            try:
                message = response.json()["error"]
            except (ValueError, KeyError):  # the error is not a JSON {"error": "..."}
                message = f"HTTP error: {response.status_code}"
            raise TranslatorError(message)

        return response.json()["translation"]
