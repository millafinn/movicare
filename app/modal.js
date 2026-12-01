
import React, { useEffect, useState } from "react";
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TextInput,
  TouchableOpacity,
  Alert,
  Linking,
  Share,
  ActivityIndicator,
  KeyboardAvoidingView,
  Platform,
} from "react-native";

import { Ionicons } from "@expo/vector-icons";
import AsyncStorage from "@react-native-async-storage/async-storage";
import * as Location from "expo-location";
import { useRouter } from "expo-router";

import { cores } from "../src/styles/cores";

const CHAVE_SEGURANCA = "@movicare_seguranca";

export default function Modal() {
  const router = useRouter();

  const [carregando, setCarregando] = useState(false);
  const [salvando, setSalvando] = useState(false);

  // Dados do contato de confiança
  const [nomeContato, setNomeContato] = useState("");
  const [telefoneContato, setTelefoneContato] = useState("");

  // Identificação médica
  const [alergias, setAlergias] = useState("");
  const [medicamentos, setMedicamentos] = useState("");
  const [informacoesMedicas, setInformacoesMedicas] = useState("");

  // Carregar informações salvas
  useEffect(() => {
    carregarDados();
  }, []);

  async function carregarDados() {
    try {
      const dados = await AsyncStorage.getItem(CHAVE_SEGURANCA);

      if (dados) {
        const informacoes = JSON.parse(dados);

        setNomeContato(informacoes.nomeContato || "");
        setTelefoneContato(informacoes.telefoneContato || "");
        setAlergias(informacoes.alergias || "");
        setMedicamentos(informacoes.medicamentos || "");
        setInformacoesMedicas(
          informacoes.informacoesMedicas || ""
        );
      }
    } catch {
      Alert.alert(
        "Erro",
        "Não foi possível carregar seus dados de segurança."
      );
    }
  }

  // Salvar contato e identificação médica
  async function salvarDados() {
    try {
      setSalvando(true);

      const dados = {
        nomeContato,
        telefoneContato,
        alergias,
        medicamentos,
        informacoesMedicas,
      };

      await AsyncStorage.setItem(
        CHAVE_SEGURANCA,
        JSON.stringify(dados)
      );

      Alert.alert(
        "Dados salvos!",
        "Suas informações de segurança foram armazenadas com sucesso."
      );
    } catch {
      Alert.alert(
        "Erro",
        "Não foi possível salvar suas informações."
      );
    } finally {
      setSalvando(false);
    }
  }

  // Abrir discador para o SAMU
  async function ligarSAMU() {
    try {
      await Linking.openURL("tel:192");
    } catch {
      Alert.alert(
        "Erro",
        "Não foi possível abrir o discador do telefone."
      );
    }
  }

  // Ligar para o contato de confiança
  async function ligarContato() {
    const telefone = telefoneContato.replace(/\D/g, "");

    if (!nomeContato.trim() || !telefone) {
      Alert.alert(
        "Contato não cadastrado",
        "Cadastre o nome e o telefone de uma pessoa de confiança primeiro."
      );
      return;
    }

    try {
      await Linking.openURL(`tel:${telefone}`);
    } catch {
      Alert.alert(
        "Erro",
        "Não foi possível abrir o discador."
      );
    }
  }

  // Compartilhar localização atual
  async function compartilharLocalizacao() {
    if (!nomeContato.trim() || !telefoneContato.trim()) {
      Alert.alert(
        "Contato necessário",
        "Cadastre o nome e o telefone do seu contato de confiança antes de compartilhar sua localização."
      );
      return;
    }

    Alert.alert(
      "Compartilhar localização",
      `Deseja obter sua localização atual para compartilhá-la com ${nomeContato}?`,
      [
        {
          text: "Cancelar",
          style: "cancel",
        },
        {
          text: "Continuar",
          onPress: obterLocalizacao,
        },
      ]
    );
  }

  async function obterLocalizacao() {
    try {
      setCarregando(true);

      // Solicitar autorização de localização
      const permissao =
        await Location.requestForegroundPermissionsAsync();

      if (permissao.status !== "granted") {
        Alert.alert(
          "Permissão necessária",
          "Para compartilhar sua localização, permita o acesso à localização do dispositivo."
        );
        return;
      }

      // Obter localização atual
      const localizacao =
        await Location.getCurrentPositionAsync({
          accuracy: Location.Accuracy.Balanced,
        });

      const latitude = localizacao.coords.latitude;
      const longitude = localizacao.coords.longitude;

      const linkMapa = `https://www.google.com/maps?q=${latitude},${longitude}`;

      const mensagem =
        `Olá! Estou compartilhando minha localização atual pelo aplicativo MoviCare.\n\n` +
        `Entre em contato comigo se necessário.\n\n` +
        `Minha localização:\n${linkMapa}`;

      // Abrir compartilhamento nativo do celular
      await Share.share({
        title: "Minha localização - MoviCare",
        message: mensagem,
      });
    } catch {
      Alert.alert(
        "Erro",
        "Não foi possível obter ou compartilhar sua localização. Tente novamente."
      );
    } finally {
      setCarregando(false);
    }
  }

  // Título das seções
  function TituloSecao({ icone, titulo }) {
    return (
      <View style={styles.tituloSecao}>
        <Ionicons
          name={icone}
          size={22}
          color={cores.secundario}
        />

        <Text style={styles.textoTituloSecao}>
          {titulo}
        </Text>
      </View>
    );
  }

  // Campo de formulário
  function Campo({
    titulo,
    valor,
    alterar,
    placeholder,
    multiline = false,
    teclado = "default",
  }) {
    return (
      <View style={styles.campoContainer}>
        <Text style={styles.label}>{titulo}</Text>

        <TextInput
          style={[
            styles.input,
            multiline && styles.inputMultiline,
          ]}
          value={valor}
          onChangeText={alterar}
          placeholder={placeholder}
          placeholderTextColor="#64748B"
          multiline={multiline}
          keyboardType={teclado}
          textAlignVertical={multiline ? "top" : "center"}
        />
      </View>
    );
  }

  return (
    <KeyboardAvoidingView
      style={styles.container}
      behavior={Platform.OS === "ios" ? "padding" : undefined}
    >
      <ScrollView
        contentContainerStyle={styles.conteudo}
        showsVerticalScrollIndicator={false}
        keyboardShouldPersistTaps="handled"
      >
        {/* Cabeçalho */}
        <View style={styles.cabecalho}>
          <TouchableOpacity
            style={styles.botaoVoltar}
            onPress={() => router.back()}
          >
            <Ionicons
              name="arrow-back"
              size={23}
              color={cores.texto}
            />
          </TouchableOpacity>

          <View style={styles.cabecalhoTexto}>
            <Text style={styles.titulo}>
              Central de Segurança
            </Text>

            <Text style={styles.subtitulo}>
              MoviCare • Cuidado e proteção
            </Text>
          </View>

          <Ionicons
            name="shield-checkmark"
            size={30}
            color={cores.primario}
          />
        </View>

        {/* Aviso */}
        <View style={styles.aviso}>
          <Ionicons
            name="information-circle"
            size={23}
            color="#60A5FA"
          />

          <Text style={styles.textoAviso}>
            Mantenha seus dados atualizados para facilitar
            o contato em situações de emergência.
          </Text>
        </View>

        {/* EMERGÊNCIA */}
        <View style={styles.cardEmergencia}>
          <View style={styles.linhaIcone}>
            <View style={styles.iconeEmergencia}>
              <Ionicons
                name="medical"
                size={25}
                color="#FCA5A5"
              />
            </View>

            <View style={{ flex: 1 }}>
              <Text style={styles.tituloCardEmergencia}>
                Emergência médica
              </Text>

              <Text style={styles.descricaoCard}>
                Precisa de atendimento médico urgente?
              </Text>
            </View>
          </View>

          <TouchableOpacity
            style={styles.botaoSAMU}
            onPress={ligarSAMU}
            activeOpacity={0.8}
          >
            <Ionicons
              name="call"
              size={21}
              color="#FFFFFF"
            />

            <Text style={styles.textoBotaoSAMU}>
              LIGAR PARA O SAMU 192
            </Text>
          </TouchableOpacity>

          <Text style={styles.observacaoEmergencia}>
            O botão abre o discador do seu celular.
          </Text>
        </View>

        {/* CONTATO DE CONFIANÇA */}
        <View style={styles.card}>
          <TituloSecao
            icone="people"
            titulo="Contato de confiança"
          />

          <Text style={styles.descricao}>
            Cadastre alguém que possa ajudar você
            em uma situação de necessidade.
          </Text>

          <Campo
            titulo="Nome do contato"
            valor={nomeContato}
            alterar={setNomeContato}
            placeholder="Ex.: Maria"
          />

          <Campo
            titulo="Telefone"
            valor={telefoneContato}
            alterar={setTelefoneContato}
            placeholder="(00) 00000-0000"
            teclado="phone-pad"
          />

          <TouchableOpacity
            style={styles.botaoAzul}
            onPress={ligarContato}
            activeOpacity={0.8}
          >
            <Ionicons
              name="call-outline"
              size={20}
              color="#FFFFFF"
            />

            <Text style={styles.textoBotao}>
              Ligar para contato
            </Text>
          </TouchableOpacity>
        </View>

        {/* IDENTIFICAÇÃO MÉDICA */}
        <View style={styles.card}>
          <TituloSecao
            icone="clipboard"
            titulo="Minha identificação médica"
          />

          <Text style={styles.descricao}>
            Informe dados importantes que podem auxiliar
            no atendimento em uma emergência.
          </Text>

          <Campo
            titulo="Alergias"
            valor={alergias}
            alterar={setAlergias}
            placeholder="Ex.: alergia a medicamentos..."
            multiline
          />

          <Campo
            titulo="Medicamentos utilizados"
            valor={medicamentos}
            alterar={setMedicamentos}
            placeholder="Informe os medicamentos..."
            multiline
          />

          <Campo
            titulo="Outras informações médicas"
            valor={informacoesMedicas}
            alterar={setInformacoesMedicas}
            placeholder="Informações importantes para o atendimento..."
            multiline
          />
        </View>

        {/* LOCALIZAÇÃO */}
        <View style={styles.card}>
          <TituloSecao
            icone="location"
            titulo="Compartilhar localização"
          />

          <Text style={styles.descricao}>
            Compartilhe sua localização atual com uma
            pessoa de confiança quando precisar de ajuda.
          </Text>

          <View style={styles.infoLocalizacao}>
            <Ionicons
              name="shield-checkmark-outline"
              size={23}
              color={cores.primario}
            />

            <Text style={styles.textoInfoLocalizacao}>
              Sua localização só será acessada após sua
              autorização e não ficará sendo rastreada
              em segundo plano.
            </Text>
          </View>

          <TouchableOpacity
            style={styles.botaoLocalizacao}
            onPress={compartilharLocalizacao}
            disabled={carregando}
            activeOpacity={0.8}
          >
            {carregando ? (
              <ActivityIndicator color="#FFFFFF" />
            ) : (
              <>
                <Ionicons
                  name="navigate"
                  size={21}
                  color="#FFFFFF"
                />

                <Text style={styles.textoBotao}>
                  Compartilhar minha localização
                </Text>
              </>
            )}
          </TouchableOpacity>
        </View>

        {/* SALVAR INFORMAÇÕES */}
        <TouchableOpacity
          style={styles.botaoSalvar}
          onPress={salvarDados}
          disabled={salvando}
          activeOpacity={0.8}
        >
          {salvando ? (
            <ActivityIndicator color="#FFFFFF" />
          ) : (
            <>
              <Ionicons
                name="save-outline"
                size={22}
                color="#FFFFFF"
              />

              <Text style={styles.textoBotaoSalvar}>
                Salvar minhas informações
              </Text>
            </>
          )}
        </TouchableOpacity>

        <Text style={styles.rodape}>
          MoviCare • Sua segurança também faz parte do cuidado.
        </Text>
      </ScrollView>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: cores.fundo,
  },

  conteudo: {
    padding: 18,
    paddingBottom: 35,
  },

  cabecalho: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 22,
    marginTop: 12,
  },

  botaoVoltar: {
    width: 42,
    height: 42,
    borderRadius: 12,
    backgroundColor: cores.card,
    alignItems: "center",
    justifyContent: "center",
    marginRight: 12,
  },

  cabecalhoTexto: {
    flex: 1,
  },

  titulo: {
    color: cores.texto,
    fontSize: 22,
    fontWeight: "bold",
  },

  subtitulo: {
    color: "#94A3B8",
    fontSize: 12,
    marginTop: 4,
  },

  aviso: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#172B45",
    padding: 14,
    borderRadius: 14,
    marginBottom: 18,
    gap: 10,
  },

  textoAviso: {
    color: "#BFDBFE",
    fontSize: 13,
    flex: 1,
    lineHeight: 20,
  },

  cardEmergencia: {
    backgroundColor: "#2B1720",
    padding: 18,
    borderRadius: 18,
    marginBottom: 18,
    borderWidth: 1,
    borderColor: "#7F1D1D",
  },

  linhaIcone: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 18,
    gap: 12,
  },

  iconeEmergencia: {
    width: 48,
    height: 48,
    backgroundColor: "#521E2B",
    borderRadius: 14,
    alignItems: "center",
    justifyContent: "center",
  },

  tituloCardEmergencia: {
    color: "#FCA5A5",
    fontSize: 18,
    fontWeight: "bold",
  },

  descricaoCard: {
    color: "#E5BFC5",
    fontSize: 13,
    marginTop: 5,
  },

  botaoSAMU: {
    backgroundColor: "#DC2626",
    padding: 16,
    borderRadius: 12,
    flexDirection: "row",
    justifyContent: "center",
    alignItems: "center",
    gap: 10,
  },

  textoBotaoSAMU: {
    color: "#FFFFFF",
    fontWeight: "bold",
    fontSize: 15,
  },

  observacaoEmergencia: {
    color: "#FCA5A5",
    fontSize: 11,
    textAlign: "center",
    marginTop: 10,
  },

  card: {
    backgroundColor: cores.card,
    padding: 18,
    borderRadius: 18,
    marginBottom: 18,
    borderWidth: 1,
    borderColor: "#1F2937",
  },

  tituloSecao: {
    flexDirection: "row",
    alignItems: "center",
    gap: 10,
    marginBottom: 10,
  },

  textoTituloSecao: {
    color: cores.texto,
    fontSize: 17,
    fontWeight: "bold",
    flex: 1,
  },

  descricao: {
    color: "#94A3B8",
    fontSize: 13,
    lineHeight: 20,
    marginBottom: 16,
  },

  campoContainer: {
    marginBottom: 14,
  },

  label: {
    color: cores.texto,
    fontSize: 13,
    fontWeight: "600",
    marginBottom: 8,
  },

  input: {
    backgroundColor: "#0B1220",
    borderWidth: 1,
    borderColor: "#374151",
    borderRadius: 11,
    paddingHorizontal: 13,
    paddingVertical: 13,
    color: cores.texto,
    fontSize: 14,
    minHeight: 48,
  },

  inputMultiline: {
    minHeight: 85,
    paddingTop: 12,
  },

  botaoAzul: {
    backgroundColor: cores.secundario,
    padding: 14,
    borderRadius: 11,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: 9,
    marginTop: 4,
  },

  textoBotao: {
    color: "#FFFFFF",
    fontSize: 14,
    fontWeight: "bold",
    textAlign: "center",
  },

  infoLocalizacao: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#132B25",
    padding: 13,
    borderRadius: 12,
    marginBottom: 16,
    gap: 10,
  },

  textoInfoLocalizacao: {
    color: "#BBF7D0",
    fontSize: 12,
    flex: 1,
    lineHeight: 19,
  },

  botaoLocalizacao: {
    backgroundColor: "#15803D",
    padding: 15,
    borderRadius: 11,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: 9,
    minHeight: 50,
  },

  botaoSalvar: {
    backgroundColor: cores.primario,
    padding: 17,
    borderRadius: 13,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: 10,
    marginTop: 2,
  },

  textoBotaoSalvar: {
    color: "#052E16",
    fontSize: 15,
    fontWeight: "bold",
  },

  rodape: {
    color: "#64748B",
    fontSize: 11,
    textAlign: "center",
    marginTop: 22,
    lineHeight: 18,
  },
});
