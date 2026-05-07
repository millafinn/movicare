import { TouchableOpacity, Text, StyleSheet } from "react-native";

export default function Botao({ titulo, onPress }) {
  return (
    <TouchableOpacity style={styles.botao} onPress={onPress}>
      <Text style={styles.texto}>{titulo}</Text>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  botao: {
    backgroundColor: "#1F2937",
    padding: 16,
    borderRadius: 12,
    marginTop: 10,
    borderWidth: 1,
    borderColor: "#374151",
  },
  texto: {
    color: "#E5E7EB",
    textAlign: "center",
    fontWeight: "600",
    fontSize: 16,
  },
});