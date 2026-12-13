package ma.project;

import jakarta.ws.rs.ProcessingException;
import jakarta.ws.rs.core.MediaType;
import jakarta.ws.rs.core.Response;
import jakarta.ws.rs.ext.ExceptionMapper;
import jakarta.ws.rs.ext.Provider;

import java.util.Map;

// The request body cannot be read (e.g., it is not valid JSON): answer 400 Bad Request instead of 500
@Provider
public class InvalidJsonMapper implements ExceptionMapper<ProcessingException> {

    @Override
    public Response toResponse(ProcessingException exception) {
        return Response.status(Response.Status.BAD_REQUEST)
                .entity(Map.of("error", "The request body must be JSON: {\"text\": \"...\"}"))
                .type(MediaType.APPLICATION_JSON)
                .build();
    }
}
