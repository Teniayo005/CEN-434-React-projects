import React, { useState } from "react";
import { StyleSheet, Text, TextInput, TouchableOpacity, View } from "react-native";

const WeightConverter = () => {
  const [kg, setKg] = useState("");
  const [lbs, setLbs] = useState("");

  const kgToLbs = (value: string) => {
    setKg(value);
    const num = parseFloat(value);
    if (!isNaN(num)) {
      setLbs((num * 2.20462).toFixed(2));
    } else {
      setLbs("");
    }
  };

  const lbsToKg = (value: string) => {
    setLbs(value);
    const num = parseFloat(value);
    if (!isNaN(num)) {
      setKg((num / 2.20462).toFixed(2));
    } else {
      setKg("");
    }
  };

  const swapValues = () => {
    const temp = kg;
    setKg(lbs);
    setLbs(temp);
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Weight Converter</Text>

      <View style={styles.card}>
        <Text style={styles.label}>Kilograms (kg)</Text>
        <TextInput
          style={styles.input}
          keyboardType="numeric"
          placeholder="Enter kg"
          placeholderTextColor="#94a3b8"
          value={kg}
          onChangeText={kgToLbs}
        />

        <TouchableOpacity style={styles.swapBtn} onPress={swapValues}>
          <Text style={styles.swapText}>⇅ Swap</Text>
        </TouchableOpacity>

        <Text style={styles.label}>Pounds (lbs)</Text>
        <TextInput
          style={styles.input}
          keyboardType="numeric"
          placeholder="Enter lbs"
          placeholderTextColor="#94a3b8"
          value={lbs}
          onChangeText={lbsToKg}
        />
      </View>

      <View style={styles.resultCard}>
        <Text style={styles.resultText}>
          {kg || lbs
            ? `${kg || 0} kg = ${lbs || 0} lbs`
            : "Enter a value to convert"}
        </Text>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#0f172a",
    justifyContent: "center",
    padding: 16,
  },
  title: {
    color: "#fff",
    fontSize: 26,
    fontWeight: "bold",
    textAlign: "center",
    marginBottom: 20,
  },
  card: {
    backgroundColor: "#1e293b",
    padding: 20,
    borderRadius: 18,
  },
  label: {
    color: "#94a3b8",
    marginBottom: 6,
  },
  input: {
    backgroundColor: "#334155",
    color: "#fff",
    padding: 12,
    borderRadius: 10,
    marginBottom: 12,
    fontSize: 18,
  },
  swapBtn: {
    alignSelf: "center",
    marginVertical: 6,
    padding: 10,
  },
  swapText: {
    color: "#2ecc71",
    fontSize: 16,
    fontWeight: "bold",
  },
  resultCard: {
    marginTop: 20,
    backgroundColor: "#1e293b",
    padding: 16,
    borderRadius: 14,
    alignItems: "center",
  },
  resultText: {
    color: "#2ecc71",
    fontSize: 18,
    fontWeight: "600",
  },
});

export default WeightConverter;
