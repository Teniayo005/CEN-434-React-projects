import { Link } from "expo-router";
import React from "react";
import { Pressable, StyleSheet, Text, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

const routes = [
  { name: "Calculator", path: "/Calculator" },
  { name: "News Aggregator", path: "/NewsAggregator" },
  { name: "Personal Budget", path: "/PersonalBudgetApp" },
  { name: "Text Editor", path: "/SimpleTextEditor"},
  { name: "Weight Converter", path: "/WeightConverter"},
];

export default function Home() {
  return (
    <SafeAreaView style={styles.container}>
      <Text style={styles.header}>My CEN 434 PROJECTS</Text>
      <Text style={styles.subHeader}>Choose a tool</Text>

      <View style={styles.grid}>
        {routes.map((r) => (
          <Link key={r.path} href={r.path as any} asChild>
            <Pressable style={styles.card}>
              <Text style={styles.icon}>{r.icon}</Text>
              <Text style={styles.cardText}>{r.name}</Text>
            </Pressable>
          </Link>
        ))}
      </View>

      <Text style={styles.footer}>Built with React Native 🚀</Text>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#490733",
    padding: 20,
  },

  header: {
    fontSize: 30,
    fontWeight: "bold",
    color: "#fff",
    marginBottom: 4,
  },

  subHeader: {
    color: "#b990bd",
    marginBottom: 20,
  },

  grid: {
    gap: 14,
  },

  card: {
    backgroundColor: "#d31cb4",
    padding: 20,
    borderRadius: 16,
    flexDirection: "row",
    alignItems: "center",
    gap: 16,
  },

  icon: {
    fontSize: 28,
  },

  cardText: {
    color: "#fff",
    fontSize: 18,
    fontWeight: "600",
  },

  footer: {
    marginTop: 30,
    textAlign: "center",
    color: "#64748b",
  },
});