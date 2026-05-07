import { View, Text, StyleSheet } from "react-native";
import Botao from "./Botao";
import Timer from "./Timer";
import { falar } from "../services/audioService";
import { cores } from "../styles/cores";

export default function CardExercicio({ nome, instrucao, tempo }) {
  return (
    <View style={styles.card}>
      <Text style={styles.titulo}>{nome}</Text>

      <Text style={styles.texto}>{instrucao}</Text>

      <Botao
        titulo="🔊 Ouvir instrução"
        onPress={() => falar(instrucao)}
      />

      <Timer duracao={tempo} />
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: cores.card,
    padding: 20,
    borderRadius: 16,
    marginBottom: 20,
  },
  titulo: {
    color: cores.secundario,
    fontSize: 20,
    marginBottom: 8,
    fontWeight: "600",
  },
  texto: {
    color: cores.texto,
    marginBottom: 12,
    fontSize: 16,
  },
});