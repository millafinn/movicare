import { View, FlatList } from "react-native";
import { useLocalSearchParams, useRouter } from "expo-router";
import CardExercicio from "../src/components/CardExercicio";
import Botao from "../src/components/Botao";
import { cores } from "../src/styles/cores";

export default function ListaExercicios() {
  const { categoria } = useLocalSearchParams();
  const router = useRouter();

  const dados = JSON.parse(categoria);

  return (
    <View style={{ flex: 1, backgroundColor: cores.fundo, padding: 15 }}>
      <Botao titulo="⬅ Voltar" onPress={() => router.back()} />

      <FlatList
        data={dados.exercicios}
        keyExtractor={(item) => item.id.toString()}
        renderItem={({ item }) => <CardExercicio {...item} />}
      />
    </View>
  );
}