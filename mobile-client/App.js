import { useState } from "react";
import { ActivityIndicator, Button, ScrollView, StyleSheet, Text, TextInput } from "react-native";
import * as Speech from "expo-speech";
import { translate } from "./translator";

export default function App() {
  const [text, setText] = useState("");
  const [translation, setTranslation] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  async function showTranslation() {
    setTranslation("");
    setError("");
    setLoading(true);

    try {
      setTranslation(await translate(text));
    } catch (e) {
      setError("Error: " + e.message);
    }

    setLoading(false);
  }

  function readAloud() {
    Speech.stop(); // stop the previous reading
    Speech.speak(translation, { language: "ar" });
  }

  return (
    <ScrollView contentContainerStyle={styles.container} keyboardShouldPersistTaps="handled">
      <Text style={styles.title}>Darija Translator</Text>

      <TextInput
        style={styles.input}
        multiline
        placeholder="Type a text to translate"
        value={text}
        onChangeText={setText}
      />

      <Button
        title="Translate"
        color="#00693e"
        onPress={showTranslation}
        disabled={loading || text.trim() === ""}
      />

      {loading && <ActivityIndicator size="large" color="#00693e" />}

      {error !== "" && <Text style={styles.error}>{error}</Text>}

      {translation !== "" && (
        <>
          <Text style={styles.result}>{translation}</Text>
          <Button title="Read aloud" color="#00693e" onPress={readAloud} />
        </>
      )}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flexGrow: 1,
    padding: 20,
    paddingTop: 70,
    gap: 20,
    backgroundColor: "#f5f5f5"
  },
  title: {
    fontSize: 26,
    fontWeight: "bold",
    color: "#00693e"
  },
  input: {
    minHeight: 120,
    padding: 12,
    borderRadius: 5,
    backgroundColor: "white",
    fontSize: 16,
    textAlignVertical: "top"
  },
  result: {
    padding: 12,
    borderRadius: 5,
    backgroundColor: "#e0efe7",
    fontSize: 22,
    lineHeight: 34,
    textAlign: "right",
    writingDirection: "rtl"
  },
  error: {
    color: "#b3261e",
    fontSize: 16
  }
});
