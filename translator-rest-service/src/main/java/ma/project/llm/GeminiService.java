package ma.project.llm;

import jakarta.json.Json;
import jakarta.json.JsonObject;
import jakarta.ws.rs.client.Client;
import jakarta.ws.rs.client.Entity;
import jakarta.ws.rs.core.MediaType;

// Google Gemini (free tier). Create an API key at https://aistudio.google.com/apikey
public class GeminiService extends LlmService {

    private static final String MODEL = "gemini-3.5-flash-lite";
    private static final String URL =
            "https://generativelanguage.googleapis.com/v1beta/models/" + MODEL + ":generateContent";

    private final String apiKey;

    public GeminiService(String apiKey) {
        this.apiKey = apiKey;
    }

    @Override
    protected String ask(String prompt) {
        // Request body: {"contents": [{"parts": [{"text": "the prompt"}]}]}
        JsonObject request = Json.createObjectBuilder()
                .add("contents", Json.createArrayBuilder()
                        .add(Json.createObjectBuilder()
                                .add("parts", Json.createArrayBuilder()
                                        .add(Json.createObjectBuilder()
                                                .add("text", prompt)))))
                .build();

        try (Client client = newClient()) {
            JsonObject response = client.target(URL)
                    .request(MediaType.APPLICATION_JSON)
                    .header("x-goog-api-key", apiKey)
                    .post(Entity.json(request), JsonObject.class);

            // Response body: {"candidates": [{"content": {"parts": [{"text": "the answer"}]}}]}
            return response.getJsonArray("candidates").getJsonObject(0)
                    .getJsonObject("content")
                    .getJsonArray("parts").getJsonObject(0)
                    .getString("text");
        }
    }
}
