package ma.project;

import jakarta.annotation.security.RolesAllowed;
import jakarta.ws.rs.Consumes;
import jakarta.ws.rs.POST;
import jakarta.ws.rs.Path;
import jakarta.ws.rs.Produces;
import jakarta.ws.rs.core.MediaType;
import jakarta.ws.rs.core.Response;
import ma.project.llm.LlmService;
import ma.project.llm.LlmServiceFactory;

import java.util.Map;
import java.util.logging.Level;
import java.util.logging.Logger;

@Path("translator")
public class TranslatorResource {

    private static final Logger LOGGER = Logger.getLogger(TranslatorResource.class.getName());

    // The LLM that performs the translation (Google Gemini, or a local LLM)
    private final LlmService llmService = LlmServiceFactory.create();

    /* URI to invoke the translate() method:
    POST http://localhost:8080/translator-rest-service/restapi/translator/translate

    Application user created in the WildFly app server (see pom.xml):
    Username: Test
    Password: Pwd123#4
    group(role): user

    curl -i -X POST -u "Test:Pwd123#4" -H "Content-Type: application/json" -d '{"text":"How are you?"}' http://localhost:8080/translator-rest-service/restapi/translator/translate
     */
    @POST
    @RolesAllowed("user")
    @Path("translate")
    @Produces(MediaType.APPLICATION_JSON)
    @Consumes(MediaType.APPLICATION_JSON)
    public Response translate(TranslationRequest request) {
        if (request == null || request.getText() == null || request.getText().isBlank()) {
            return error(Response.Status.BAD_REQUEST, "The text to translate is missing.");
        }

        try {
            String translation = llmService.translate(request.getText());
            return Response.ok(new TranslationResponse(translation)).build();
        } catch (RuntimeException e) {
            // The LLM cannot be reached, the API key is invalid, the free quota is exceeded, etc.
            LOGGER.log(Level.SEVERE, "The call to the LLM failed", e);
            return error(Response.Status.BAD_GATEWAY, "The LLM could not translate the text. Please try again later.");
        }
    }

    private Response error(Response.Status status, String message) {
        return Response.status(status).entity(Map.of("error", message)).build();
    }
}
