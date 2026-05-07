import { useState, useEffect } from "react";
import { View, Text, StyleSheet } from "react-native";
import Botao from "./Botao";
import { cores } from "../styles/cores";

export default function Timer({ duracao = 60 }) {
  const [tempo, setTempo] = useState(duracao);
  const [ativo, setAtivo] = useState(false);

  useEffect(() => {
    let intervalo;

    if (ativo && tempo > 0) {
      intervalo = setInterval(() => {
        setTempo((t) => t - 1);
      }, 1000);
    }

    if (tempo === 0) {
      setAtivo(false);
    }

    return () => clearInterval(intervalo);
  }, [ativo, tempo]);

  return (
    <View style={styles.container}>
      <Text style={styles.tempo}>{tempo}s</Text>

      <View style={styles.botoes}>
        <Botao titulo="▶ Iniciar" onPress={() => setAtivo(true)} />
        <Botao
          titulo="↺ Resetar"
          onPress={() => {
            setTempo(duracao);
            setAtivo(false);
          }}
        />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    marginTop: 15,
  },
  tempo: {
    color: cores.primario,
    fontSize: 32,
    textAlign: "center",
    marginBottom: 10,
    fontWeight: "bold",
  },
  botoes: {
    flexDirection: "row",
    justifyContent: "space-around",
  },
});