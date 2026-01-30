import React, { useState } from "react";
import {
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native";

const SimpleTextEditor = () => {
  const [text, setText] = useState("");
  const [savedText, setSavedText] = useState("");
  const [status, setStatus] = useState("Not saved");

  const saveText = () => {
    setSavedText(text);
    setStatus("Saved");
  };

  const clearText = () => {
    setText("");
    setSavedText("");
    setStatus("Cleared");
  };

  return (
    <View style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <Text style={styles.title}>Quick Notes</Text>
        <Text style={styles.status}>{status}</Text>
      </View>

      {/* Editor */}
      <TextInput
        style={styles.editor}
        multiline
        value={text}
        onChangeText={(t) => {
          setText(t);
          setStatus("Editing...");
        }}
        placeholder="Start typing your thoughts..."
        placeholderTextColor="#94a3b8"
      />

      {/* Buttons */}
      <View style={styles.actions}>
        <TouchableOpacity style={styles.saveBtn} onPress={saveText}>
          <Text style={styles.btnText}>Save</Text>
        </TouchableOpacity>

        <TouchableOpacity style={styles.clearBtn} onPress={clearText}>
          <Text style={styles.btnText}>Clear</Text>
        </TouchableOpacity>
      </View>

      {/* Saved Preview */}
      {savedText !== "" && (
        <View style={styles.previewBox}>
          <Text style={styles.previewTitle}>Saved Note</Text>
          <ScrollView>
            <Text style={styles.previewText}>{savedText}</Text>
          </ScrollView>
        </View>
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#0f172a",
    padding: 16,
  },

  header: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 10,
  },

  title: {
    color: "#fff",
    fontSize: 24,
    fontWeight: "bold",
  },

  status: {
    color: "#94a3b8",
    fontSize: 12,
  },

  editor: {
    backgroundColor: "#1e293b",
    color: "#fff",
    borderRadius: 14,
    padding: 16,
    fontSize: 16,
    minHeight: 160,
    textAlignVertical: "top",
  },

  actions: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginVertical: 12,
  },

  saveBtn: {
    backgroundColor: "#2ecc71",
    padding: 14,
    borderRadius: 12,
    flex: 1,
    marginRight: 6,
    alignItems: "center",
  },

  clearBtn: {
    backgroundColor: "#ff3b30",
    padding: 14,
    borderRadius: 12,
    flex: 1,
    marginLeft: 6,
    alignItems: "center",
  },

  btnText: {
    color: "#fff",
    fontWeight: "bold",
  },

  previewBox: {
    backgroundColor: "#1e293b",
    borderRadius: 14,
    padding: 14,
    marginTop: 10,
    maxHeight: 150,
  },

  previewTitle: {
    color: "#94a3b8",
    marginBottom: 6,
  },

  previewText: {
    color: "#fff",
  },
});

export default SimpleTextEditor;
