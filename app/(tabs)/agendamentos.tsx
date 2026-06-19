import { View, Text, StyleSheet, TouchableOpacity, ScrollView } from "react-native";
import { Ionicons } from "@expo/vector-icons";

export default function Agendamentos() {
  return (
    <ScrollView style={styles.container}>
      <Text style={styles.title}>Seus Agendamentos</Text>

      <View style={styles.card}>
        <Text style={styles.cardTitle}>Corte de cabelo</Text>
        <Text style={styles.cardDetail}>Data: 10/10/2025 - 15:00</Text>
        <Text style={styles.cardDetail}>Cliente: Maria Silva</Text>
        <TouchableOpacity style={styles.button}>
          <Text style={styles.buttonText}>Ver detalhes</Text>
        </TouchableOpacity>
      </View>

      <View style={styles.card}>
        <Text style={styles.cardTitle}>Maquiagem</Text>
        <Text style={styles.cardDetail}>Data: 12/10/2025 - 10:00</Text>
        <Text style={styles.cardDetail}>Cliente: Ana Souza</Text>
        <TouchableOpacity style={styles.button}>
          <Text style={styles.buttonText}>Ver detalhes</Text>
        </TouchableOpacity>
      </View>

      <TouchableOpacity style={styles.addButton}>
        <Ionicons name="add" size={24} color="#fff" />
        <Text style={styles.addText}>Novo Horário</Text>
      </TouchableOpacity>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 20, backgroundColor: "#fff" },
  title: { fontSize: 24, fontWeight: "bold", marginBottom: 20 },
  card: { backgroundColor: "#f2f2f2", borderRadius: 10, padding: 15, marginBottom: 15 },
  cardTitle: { fontWeight: "bold", fontSize: 16, marginBottom: 5 },
  cardDetail: { color: "gray" },
  button: { marginTop: 10, backgroundColor: "#000", padding: 10, borderRadius: 8 },
  buttonText: { color: "#fff", textAlign: "center" },
  addButton: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: "#000",
    padding: 15,
    borderRadius: 10,
    marginTop: 30,
  },
  addText: { color: "#fff", marginLeft: 8, fontWeight: "bold" },
});
