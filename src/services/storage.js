import AsyncStorage from "@react-native-async-storage/async-storage";

export async function salvarProgresso(id) {
  const dados = await AsyncStorage.getItem("progresso");
  let lista = dados ? JSON.parse(dados) : [];

  if (!lista.includes(id)) {
    lista.push(id);
  }

  await AsyncStorage.setItem("progresso", JSON.stringify(lista));
}