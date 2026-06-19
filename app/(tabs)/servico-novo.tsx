import { View, Text, TextInput, TouchableOpacity, StyleSheet } from "react-native";

export default function ServicoNovo() {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>Cadastrar Novo Serviço</Text>
      <TextInput style={styles.input} placeholder="Nome do serviço" />
      <TextInput style={styles.input} placeholder="Preço" keyboardType="numeric" />
      <TouchableOpacity style={styles.button}>
        <Text style={styles.buttonText}>Salvar</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#fff", padding: 20 },
  title: { fontSize: 24, fontWeight: "bold", marginBottom: 20 },
  input: {
    borderWidth: 1,
    borderColor: "#000",
    borderRadius: 10,
    padding: 10,
    marginBottom: 15,
  },
  button: { backgroundColor: "#000", padding: 15, borderRadius: 10 },
  buttonText: { color: "#fff", textAlign: "center", fontWeight: "bold" },
});
