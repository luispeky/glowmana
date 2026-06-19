import { View, Text, TouchableOpacity, StyleSheet, ImageBackground } from "react-native";
import { LinearGradient } from "expo-linear-gradient";
import { useRouter } from "expo-router";

export default function SelectUser() {
  const router = useRouter();

  return (
    <ImageBackground
      source={require("../assets/bg.jpg")}
      style={styles.bg}
      blurRadius={3}
    >
      <LinearGradient
        colors={["rgba(0,0,0,0.8)", "rgba(0,0,0,0.9)"]}
        style={styles.overlay}
      >
        <View style={styles.container}>
          <Text style={styles.logo}>GlowMana</Text>
          <Text style={styles.subtitle}>Escolha o tipo de acesso</Text>

          <TouchableOpacity
            style={[styles.button, { backgroundColor: "#e91e63" }]}
            onPress={() => router.push("/login?type=cliente")}
          >
            <Text style={styles.buttonText}>Cliente</Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={[styles.button, { backgroundColor: "#673ab7" }]}
            onPress={() => router.push("/login?type=loja")}
          >
            <Text style={styles.buttonText}>Loja</Text>
          </TouchableOpacity>
        </View>
      </LinearGradient>
    </ImageBackground>
  );
}

const styles = StyleSheet.create({
  bg: {
    flex: 1,
  },
  overlay: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
  },
  container: {
    alignItems: "center",
  },
  logo: {
    fontSize: 42,
    fontWeight: "bold",
    color: "#fff",
    marginBottom: 10,
  },
  subtitle: {
    color: "#ccc",
    fontSize: 16,
    marginBottom: 30,
  },
  button: {
    width: 220,
    paddingVertical: 15,
    borderRadius: 20,
    marginBottom: 15,
  },
  buttonText: {
    color: "#fff",
    textAlign: "center",
    fontWeight: "bold",
    fontSize: 18,
  },
});
