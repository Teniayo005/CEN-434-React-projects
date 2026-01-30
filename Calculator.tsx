import React, { useState } from "react";
import { StyleSheet, Text, TouchableOpacity, View } from "react-native";

const Calculator = () => {
  const [input, setInput] = useState("");
  const [result, setResult] = useState("");

  const handlePress = (value: string) => {
    if (value === "AC") {
      setInput("");
      setResult("");
      return;
    }

    if (value === "DEL") {
      setInput(input.slice(0, -1));
      return;
    }

    if (value === "=") {
      try {
        const evalResult = eval(input);
        setResult(evalResult.toString());
      } catch {
        setResult("Error");
      }
      return;
    }

    setInput(input + value);
  };

  const buttons = [
    ["AC", "DEL", "/", "*"],
    ["7", "8", "9", "-"],
    ["4", "5", "6", "+"],
    ["1", "2", "3", "="],
    ["0", ".",],
  ];

  return (
    <View style={styles.container}>
      <View style={styles.display}>
        <Text style={styles.inputText}>{input || "0"}</Text>
        {result !== "" && <Text style={styles.resultText}>= {result}</Text>}
      </View>

      <View style={styles.buttonContainer}>
        {buttons.map((row, rowIndex) => (
          <View key={rowIndex} style={styles.row}>
            {row.map((btn) => (
              <TouchableOpacity
                key={btn}
                style={[
                  styles.button,
                  btn === "=" && styles.equalButton,
                  ["+", "-", "*", "/"].includes(btn) && styles.operatorButton,
                  btn === "AC" && styles.clearButton,
                ]}
                onPress={() => handlePress(btn)}
              >
                <Text style={styles.buttonText}>{btn}</Text>
              </TouchableOpacity>
            ))}
          </View>
        ))}
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "flex-end",
    backgroundColor: "#121212",
    padding: 16,
  },
  display: {
    marginBottom: 20,
    alignItems: "flex-end",
  },
  inputText: {
    fontSize: 42,
    color: "#fff",
  },
  resultText: {
    fontSize: 26,
    color: "#9e9e9e",
  },
  buttonContainer: {
    marginBottom: 20,
  },
  row: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginBottom: 12,
  },
  button: {
    flex: 1,
    backgroundColor: "#1995e7",
    margin: 5,
    marginRight: 0,
    padding: 18,
    borderRadius: 12,
    alignItems: "center",
  },
  buttonText: {
    fontSize: 22,
    color: "#fff",
    fontWeight: "600",
  },
  operatorButton: {
    backgroundColor: "#ff9500",
  },
  equalButton: {
    backgroundColor: "#34c759",
  },
  clearButton: {
    backgroundColor: "#ff3b30",
  },
});

export default Calculator;
