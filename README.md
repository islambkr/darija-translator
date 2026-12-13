# Darija Translator

CSC 3374 – Mini Project 2. A RESTful web service that translates a text (e.g., English) into Moroccan Arabic
Dialect (Darija) using an LLM, with four clients.

| Folder | Content |
|---|---|
| `translator-rest-service` | REST web service: Jakarta REST, basic authentication, WildFly 35 (Maven project) |
| `chrome-extension` | Chrome extension: Manifest V3, side panel, context menu, read aloud |
| `php-client` | PHP web page |
| `python-client` | Python console app |
| `mobile-client` | React Native app (Expo), read aloud |
| `docs/uml` | UML diagrams: class, deployment, sequence, use case |

## 1. Start the REST service

JDK 21 or newer is required. Maven and WildFly are downloaded automatically.

```bash
cd translator-rest-service
export GEMINI_API_KEY=your_key        # free key: https://aistudio.google.com/apikey
./mvnw clean package wildfly:run      # on Windows: mvnw.cmd
```

Without `GEMINI_API_KEY`, the service uses a local LLM with [Ollama](https://ollama.com) instead
(`ollama pull gemma4:e2b-mlx`, or change the model in `OllamaService.java`).

The application user is created automatically: username `Test`, password `Pwd123#4`, role `user`.

Test with cURL:

```bash
curl -i -X POST -u "Test:Pwd123#4" -H "Content-Type: application/json" -d '{"text":"How are you?"}' http://localhost:8080/translator-rest-service/restapi/translator/translate
```

## 2. Start a client

**Chrome extension:** open `chrome://extensions`, enable *Developer mode*, click *Load unpacked* and choose the
`chrome-extension` folder. Then select a text in a web page, right-click on it and choose *Translate "..." to Darija*.

**PHP client:** then open <http://localhost:8000>

```bash
cd php-client
php -S localhost:8000
```

**Python client:**

```bash
cd python-client
python3 -m venv .venv
source .venv/bin/activate
pip install -r requirements.txt
python main.py
```

**Mobile app:** the phone (with the Expo Go app) and the computer must be on the same Wi-Fi network.

1. Start the REST service so that the phone can reach it:
   `./mvnw clean package wildfly:run -Dwildfly.serverArgs="-b=0.0.0.0"`
2. In `mobile-client/translator.js`, write the IP address of the computer (on macOS: `ipconfig getifaddr en0`).
3. Start the app and scan the QR code with the phone:

```bash
cd mobile-client
npm install
npx expo start
```
