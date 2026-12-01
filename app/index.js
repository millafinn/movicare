
import { View, Text, StyleSheet } from "react-native";
import Botao from "../src/components/Botao";
import { useRouter } from "expo-router";
import { cores } from "../src/styles/cores";

export default function Index() {
  const router = useRouter();

  return (
    <View style={styles.container}>

      <Text style={styles.titulo}>MoviCare</Text>

      <Text style={styles.subtitulo}>
        Cuide do seu corpo e da sua mente 💙
      </Text>

      <Botao
        titulo="💪 Iniciar Exercícios"
        onPress={() => router.push("/exercicios")}
      />

      <Botao
        titulo="📖 Bíblia em Áudio"
        onPress={() => router.push("/biblia")}
      />

      <Botao
        titulo="🛡️ Central de Segurança"
        onPress={() => router.push("/modal")}
      />

    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: cores.fundo,
    justifyContent: "center",
    alignItems: "center",
    padding: 20,
  },

  titulo: {
    color: cores.texto,
    fontSize: 32,
    marginBottom: 10,
    fontWeight: "bold",
  },

  subtitulo: {
    color: cores.texto,
    fontSize: 16,
    marginBottom: 30,
    opacity: 0.7,
    textAlign: "center",
  },
});
