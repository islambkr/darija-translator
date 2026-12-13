package ma.project.llm;

import jakarta.json.Json;
import jakarta.json.JsonObject;
import jakarta.ws.rs.client.Client;
import jakarta.ws.rs.client.Entity;
import jakarta.ws.rs.core.MediaType;

// Lightweight LLM running locally with Ollama (https://ollama.com)
public class OllamaService extends LlmService {

    // Download the model once with: ollama pull gemma4:e2b-mlx   (on Windows/Linux: gemma4:e2b)
    private static final String MODEL = "gemma4:e2b-mlx";
    private static final String URL = "http://localhost:11434/api/generate";

    @Override
    protected String ask(String prompt) {
        JsonObject request = Json.createObjectBuilder()
                .add("model", MODEL)
                .add("prompt", prompt)
                .add("stream", false)   // send the whole answer at once
                .add("think", false)    // answer directly, without a reasoning step
                .add("options", Json.createObjectBuilder().add("temperature", 0))
                .build();

        try (Client client = newClient()) {
            JsonObject response = client.target(URL)
                    .request(MediaType.APPLICATION_JSON)
                    .post(Entity.json(request), JsonObject.class);

            return response.getString("response");
        }
    }
}
