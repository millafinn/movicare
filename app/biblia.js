import { View, StyleSheet } from "react-native";
import { WebView } from "react-native-webview";
import Botao from "../src/components/Botao";
import { useRouter } from "expo-router";
import { cores } from "../src/styles/cores";

export default function Biblia() {
  const router = useRouter();

  return (
    <View style={styles.container}>
      
      <Botao titulo="⬅ Voltar" onPress={() => router.back()} />

      <WebView
        source={{ uri: "https://bibliaemaudio.com.br/" }}
        style={styles.webview}
      />

    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: cores.fundo,
  },
  webview: {
    flex: 1,
    marginTop: 10,
  },
});