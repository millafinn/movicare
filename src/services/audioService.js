import * as Speech from "expo-speech";

export function falar(texto) {
  Speech.stop();

  Speech.speak(texto, {
    language: "pt-BR",
    rate: 0.9,
    pitch: 1.0,
  });
}

export function parar() {
  Speech.stop();
}