import React, { useEffect, useState } from "react";
import {
  FlatList,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native";

interface Expense {
  id: number;
  desc: string;
  amount: number;
  category: string;
}

const categories = ["Food", "Transport", "Bills", "Shopping", "Other"];

const PersonalBudgetApp = () => {
  const [income, setIncome] = useState("");
  const [expenses, setExpenses] = useState<Expense[]>([]);
  const [description, setDescription] = useState("");
  const [amount, setAmount] = useState("");
  const [category, setCategory] = useState("Other");
  const [balance, setBalance] = useState(0);

  useEffect(() => {
    const totalExpenses = expenses.reduce((sum, exp) => sum + exp.amount, 0);
    setBalance((parseFloat(income) || 0) - totalExpenses);
  }, [income, expenses]);

  const addExpense = () => {
    if (!description || !amount) return;

    setExpenses([
      ...expenses,
      {
        id: Date.now(),
        desc: description,
        amount: parseFloat(amount),
        category,
      },
    ]);
    setDescription("");
    setAmount("");
  };

  const deleteExpense = (id: number) => {
    setExpenses(expenses.filter((e) => e.id !== id));
  };

  const totalExpenses = expenses.reduce((sum, e) => sum + e.amount, 0);

  const renderExpense = ({ item }: { item: Expense }) => (
    <View style={styles.expenseCard}>
      <View>
        <Text style={styles.expenseDesc}>{item.desc}</Text>
        <Text style={styles.categoryText}>{item.category}</Text>
      </View>

      <View style={{ alignItems: "flex-end" }}>
        <Text style={styles.expenseAmount}>- ₦{item.amount.toFixed(2)}</Text>
        <TouchableOpacity onPress={() => deleteExpense(item.id)}>
          <Text style={styles.deleteText}>Delete</Text>
        </TouchableOpacity>
      </View>
    </View>
  );

  return (
    <View style={styles.container}>
      {/* Dashboard */}
      <View style={styles.dashboard}>
        <Text style={styles.balanceLabel}>Balance</Text>
        <Text
          style={[
            styles.balanceAmount,
            { color: balance >= 0 ? "#2ecc71" : "#ff3b30" },
          ]}
        >
          ₦{balance.toFixed(2)}
        </Text>

        <View style={styles.statsRow}>
          <View>
            <Text style={styles.statLabel}>Income</Text>
            <Text style={styles.incomeText}>₦{parseFloat(income) || 0}</Text>
          </View>
          <View>
            <Text style={styles.statLabel}>Expenses</Text>
            <Text style={styles.expenseTotalText}>
              ₦{totalExpenses.toFixed(2)}
            </Text>
          </View>
        </View>
      </View>

      {/* Income Input */}
      <TextInput
        style={styles.input}
        placeholder="Monthly Income"
        placeholderTextColor="#94a3b8"
        keyboardType="numeric"
        value={income}
        onChangeText={setIncome}
      />

      {/* Add Expense Section */}
      <View style={styles.quickAdd}>
        <TextInput
          style={[styles.input, { flex: 1 }]}
          placeholder="Expense name"
          placeholderTextColor="#94a3b8"
          value={description}
          onChangeText={setDescription}
        />
        <TextInput
          style={[styles.input, { width: 90 }]}
          placeholder="₦"
          placeholderTextColor="#94a3b8"
          keyboardType="numeric"
          value={amount}
          onChangeText={setAmount}
        />
      </View>

      {/* Category Selector */}
      <View style={styles.categoryRow}>
        {categories.map((cat) => (
          <TouchableOpacity
            key={cat}
            style={[
              styles.categoryBtn,
              category === cat && styles.categoryActive,
            ]}
            onPress={() => setCategory(cat)}
          >
            <Text
              style={[
                styles.categoryBtnText,
                category === cat && { color: "#fff" },
              ]}
            >
              {cat}
            </Text>
          </TouchableOpacity>
        ))}
      </View>

      <TouchableOpacity style={styles.addBtn} onPress={addExpense}>
        <Text style={styles.addBtnText}>Add Expense</Text>
      </TouchableOpacity>

      {/* Expense List */}
      {expenses.length === 0 ? (
        <Text style={styles.emptyText}>No expenses yet. Stay disciplined 💪</Text>
      ) : (
        <FlatList
          data={expenses}
          keyExtractor={(item) => item.id.toString()}
          renderItem={renderExpense}
          style={{ marginTop: 10 }}
        />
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

  dashboard: {
    backgroundColor: "#1e293b",
    borderRadius: 18,
    padding: 20,
    marginBottom: 16,
  },
  balanceLabel: { color: "#94a3b8" },
  balanceAmount: { fontSize: 32, fontWeight: "bold", marginVertical: 6 },

  statsRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginTop: 10,
  },
  statLabel: { color: "#94a3b8", fontSize: 12 },
  incomeText: { color: "#2ecc71", fontSize: 18, fontWeight: "600" },
  expenseTotalText: { color: "#ff3b30", fontSize: 18, fontWeight: "600" },

  input: {
    backgroundColor: "#1e293b",
    color: "#fff",
    padding: 12,
    borderRadius: 10,
    marginBottom: 10,
  },

  quickAdd: { flexDirection: "row", gap: 8 },

  categoryRow: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: 8,
    marginBottom: 10,
  },
  categoryBtn: {
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 20,
    backgroundColor: "#334155",
  },
  categoryActive: { backgroundColor: "#2ecc71" },
  categoryBtnText: { color: "#cbd5e1", fontSize: 12 },

  addBtn: {
    backgroundColor: "#cc0909",
    padding: 14,
    marginRight: 250,
     marginLeft: 250,
    borderRadius: 12,
    alignItems: "center",
    marginBottom: 12,
  },
  addBtnText: { color: "#fff", fontWeight: "bold" },

  expenseCard: {
    flexDirection: "row",
    justifyContent: "space-between",
    backgroundColor: "#1e293b",
    padding: 14,
    borderRadius: 12,
    marginBottom: 8,
  },
  expenseDesc: { color: "#fff", fontSize: 16 },
  categoryText: { color: "#94a3b8", fontSize: 12 },

  expenseAmount: { color: "#ff6b6b", fontWeight: "bold" },
  deleteText: { color: "#94a3b8", fontSize: 12, marginTop: 4 },

  emptyText: {
    textAlign: "center",
    color: "#94a3b8",
    marginTop: 20,
  },
});

export default PersonalBudgetApp;
