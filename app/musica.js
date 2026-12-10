
import { useState } from "react";
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  ScrollView,
} from "react-native";
import { cores } from "../src/styles/cores";

const categorias = [
  {
    id: 1,
    nome: "Relaxar",
    descricao: "Músicas tranquilas para momentos de descanso.",
    icone: "🌙",
  },
  {
    id: 2,
    nome: "Movimento",
    descricao: "Músicas animadas para acompanhar os exercícios.",
    icone: "🎸",
  },
  {
    id: 3,
    nome: "Concentração",
    descricao: "Músicas instrumentais para manter o foco.",
    icone: "🎹",
  },
  {
    id: 4,
    nome: "Minha playlist",
    descricao: "Suas músicas favoritas em um só lugar.",
    icone: "❤️",
  },
];

export default function Musica() {
  const [categoriaSelecionada, setCategoriaSelecionada] = useState(null);

  return (
    <ScrollView style={estilos.container}>
      <Text style={estilos.titulo}>Música 🎵</Text>

      <Text style={estilos.subtitulo}>
        Ouça o que combina com seu momento.
      </Text>

      {categorias.map((categoria) => (
        <TouchableOpacity
          key={categoria.id}
          style={[
            estilos.card,
            categoriaSelecionada === categoria.id &&
              estilos.cardSelecionado,
          ]}
          onPress={() => setCategoriaSelecionada(categoria.id)}
          activeOpacity={0.8}
        >
          <Text style={estilos.icone}>{categoria.icone}</Text>

          <View style={estilos.informacoes}>
            <Text style={estilos.nome}>{categoria.nome}</Text>
            <Text style={estilos.descricao}>
              {categoria.descricao}
            </Text>
          </View>
        </TouchableOpacity>
      ))}

      {categoriaSelecionada !== null && (
        <View style={estilos.areaMusicas}>
          <Text style={estilos.tituloArea}>
            {categorias.find(
              (item) => item.id === categoriaSelecionada
            ).nome}
          </Text>

          <Text style={estilos.mensagem}>
            Em breve, suas músicas aparecerão aqui.
          </Text>
        </View>
      )}
    </ScrollView>
  );
}

const estilos = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: cores.fundo,
    padding: 20,
  },
  titulo: {
    color: cores.texto,
    fontSize: 28,
    fontWeight: "bold",
    marginTop: 20,
  },
  subtitulo: {
    color: cores.texto,
    fontSize: 16,
    opacity: 0.7,
    marginTop: 8,
    marginBottom: 25,
  },
  card: {
    backgroundColor: cores.card,
    padding: 20,
    borderRadius: 16,
    marginBottom: 15,
    flexDirection: "row",
    alignItems: "center",
    borderWidth: 1,
    borderColor: "#1F2937",
  },
  cardSelecionado: {
    borderColor: cores.primario,
  },
  icone: {
    fontSize: 32,
    marginRight: 15,
  },
  informacoes: {
    flex: 1,
  },
  nome: {
    color: cores.texto,
    fontSize: 18,
    fontWeight: "bold",
    marginBottom: 5,
  },
  descricao: {
    color: "#9CA3AF",
    fontSize: 13,
    lineHeight: 19,
  },
  areaMusicas: {
    backgroundColor: cores.card,
    padding: 20,
    borderRadius: 16,
    marginTop: 5,
    marginBottom: 30,
  },
  tituloArea: {
    color: cores.primario,
    fontSize: 18,
    fontWeight: "bold",
    marginBottom: 10,
  },
  mensagem: {
    color: cores.texto,
    fontSize: 14,
  },
});
