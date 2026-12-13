package ma.project;

import jakarta.ws.rs.ApplicationPath;
import jakarta.ws.rs.core.Application;

@ApplicationPath("restapi")
public class RestApiApplication extends Application {
    // Needed to enable Jakarta REST and specify path.
}
