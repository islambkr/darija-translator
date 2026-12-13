package ma.project;

// JSON body received by the translate() method: {"text": "..."}
public class TranslationRequest {

    private String text;

    public TranslationRequest() {
    }

    public String getText() {
        return text;
    }

    public void setText(String text) {
        this.text = text;
    }
}
