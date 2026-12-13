import requests

from translator_client import TranslatorClient, TranslatorError


def main():
    client = TranslatorClient("Test", "Pwd123#4")

    print("=== Darija Translator (Python client) ===")
    print('Type a text to translate, or "exit" to quit.')

    while True:
        text = input("\nText: ").strip()

        if text == "":
            continue
        if text.lower() == "exit":
            break

        try:
            print("Darija:", client.translate(text))
        except TranslatorError as error:
            print("Error:", error)
        except requests.RequestException:
            print("Error: cannot reach the REST service. Is WildFly running?")


if __name__ == "__main__":
    main()
