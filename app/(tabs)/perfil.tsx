import { View, Text, TextInput, StyleSheet, TouchableOpacity, } from "react-native";
import { useState } from "react";
import { Ionicons } from "@expo/vector-icons";

export default function Perfil() {
  const [nome, setNome] = useState("Fulana");
  const [email, setEmail] = useState("fulana123@gmail.com");
  const [senha, setSenha] = useState("123456");
  const [confirma, setConfirma] = useState("123456");
  const [mostrar, setMostrar] = useState(false);

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Perfil</Text>

      <View style={styles.avatarContainer}>
        <Ionicons name="person-circle" size={100} color="black" />
        <Ionicons name="camera" size={24} color="gray" style={styles.cameraIcon} />
      </View>

      <Text style={styles.label}>Nome</Text>
      <TextInput style={styles.input} value={nome} onChangeText={setNome} />

      <Text style={styles.label}>E-mail</Text>
      <TextInput style={styles.input} value={email} onChangeText={setEmail} />

      <Text style={styles.label}>Senha</Text>
      <View style={styles.passwordContainer}>
        <TextInput
          style={[styles.input, { flex: 1, borderWidth: 0 }]}
          value={senha}
          secureTextEntry={!mostrar}
          onChangeText={setSenha}
        />
        <TouchableOpacity onPress={() => setMostrar(!mostrar)}>
          <Ionicons name={mostrar ? "eye" : "eye-off"} size={22} />
        </TouchableOpacity>
      </View>

      <Text style={styles.label}>Confirma senha</Text>
      <TextInput
        style={styles.input}
        value={confirma}
        secureTextEntry={!mostrar}
        onChangeText={setConfirma}
      />

      <TouchableOpacity style={styles.button}>
        <Text style={styles.buttonText}>Salvar</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#fff", padding: 20 },
  title: { fontSize: 26, fontWeight: "bold", marginBottom: 20 },
  avatarContainer: { alignItems: "center", marginBottom: 20 },
  cameraIcon: { position: "absolute", bottom: 10, right: 120 },
  label: { fontWeight: "600", marginTop: 10 },
  input: { borderWidth: 1, borderColor: "#000", borderRadius: 10, padding: 10, marginTop: 5 },
  passwordContainer: { flexDirection: "row", alignItems: "center", borderWidth: 1, borderColor: "#000", borderRadius: 10, paddingHorizontal: 10, marginTop: 5 },
  button: { backgroundColor: "#000", padding: 15, borderRadius: 10, marginTop: 20 },
  buttonText: { color: "#fff", textAlign: "center", fontWeight: "bold" },
});
