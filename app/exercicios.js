import { View, FlatList, Text, TouchableOpacity } from "react-native";
import { categorias } from "../src/data/exercicios";
import { useRouter } from "expo-router";
import { cores } from "../src/styles/cores";
import Botao from "../src/components/Botao";

export default function Exercicios() {
  const router = useRouter();

  return (
    <View style={{ flex: 1, backgroundColor: cores.fundo, padding: 15 }}>
      <Botao titulo="⬅ Voltar" onPress={() => router.back()} />

      <FlatList
        data={categorias}
        keyExtractor={(item) => item.id.toString()}
        renderItem={({ item }) => (
          <TouchableOpacity
            style={{
              backgroundColor: cores.card,
              padding: 20,
              borderRadius: 16,
              marginBottom: 15,
            }}
            onPress={() =>
              router.push({
                pathname: "/listaExercicios",
                params: { categoria: JSON.stringify(item) },
              })
            }
          >
            <Text
              style={{
                color: cores.secundario,
                fontSize: 18,
                fontWeight: "600",
              }}
            >
              {item.nome}
            </Text>
          </TouchableOpacity>
        )}
      />
    </View>
  );
}