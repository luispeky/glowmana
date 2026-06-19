import { View, Text, StyleSheet, TouchableOpacity, ScrollView } from "react-native";
import { Ionicons } from "@expo/vector-icons";

export default function HomeScreen() {
  return (
    <ScrollView style={styles.container} contentContainerStyle={{ paddingBottom: 40 }}>
      {/* Saudação */}
      <Text style={styles.title}>Olá, Fulana 👋</Text>
      <Text style={styles.subtitle}>Bem-vinda ao seu painel</Text>

      {/* Cards principais */}
      <View style={styles.cardContainer}>
        <TouchableOpacity style={styles.card}>
          <Ionicons name="calendar" size={28} color="#000" />
          <Text style={styles.cardText}>Agendamentos</Text>
        </TouchableOpacity>

        <TouchableOpacity style={styles.card}>
          <Ionicons name="cut" size={28} color="#000" />
          <Text style={styles.cardText}>Serviços</Text>
        </TouchableOpacity>

        <TouchableOpacity style={styles.card}>
          <Ionicons name="chatbubbles" size={28} color="#000" />
          <Text style={styles.cardText}>Feedback</Text>
        </TouchableOpacity>
      </View>

      {/* Ações rápidas */}
      <Text style={styles.sectionTitle}>Ações rápidas</Text>

      <View style={styles.quickActions}>
        <TouchableOpacity style={styles.actionButton}>
          <Ionicons name="add-circle-outline" size={24} color="#fff" />
          <Text style={styles.actionText}>Novo Serviço</Text>
        </TouchableOpacity>

        <TouchableOpacity style={styles.actionButton}>
          <Ionicons name="megaphone-outline" size={24} color="#fff" />
          <Text style={styles.actionText}>Nova Promoção</Text>
        </TouchableOpacity>

        <TouchableOpacity style={styles.actionButton}>
          <Ionicons name="calendar-outline" size={24} color="#fff" />
          <Text style={styles.actionText}>Novo Horário</Text>
        </TouchableOpacity>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#fff",
    padding: 20,
  },
  title: {
    fontSize: 26,
    fontWeight: "bold",
    color: "#000",
  },
  subtitle: {
    fontSize: 16,
    color: "gray",
    marginBottom: 30,
  },
  cardContainer: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginBottom: 30,
  },
  card: {
    backgroundColor: "#f2f2f2",
    borderRadius: 15,
    width: "30%",
    height: 100,
    justifyContent: "center",
    alignItems: "center",
  },
  cardText: {
    marginTop: 10,
    fontWeight: "600",
    textAlign: "center",
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: "bold",
    marginBottom: 15,
  },
  quickActions: {
    gap: 15,
  },
  actionButton: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#000",
    padding: 15,
    borderRadius: 10,
    gap: 10,
  },
  actionText: {
    color: "#fff",
    fontWeight: "600",
    fontSize: 16,
  },
});
