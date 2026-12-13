package ma.project.llm;

// Chooses the LLM: Google Gemini if an API key is configured, otherwise the local LLM
public class LlmServiceFactory {

    public static LlmService create() {
        // The API key is secret: it is read from an environment variable, never written in the code
        String apiKey = System.getenv("GEMINI_API_KEY");

        if (apiKey == null || apiKey.isBlank()) {
            return new OllamaService();
        }
        return new GeminiService(apiKey);
    }
}
