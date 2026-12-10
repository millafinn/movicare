
import { Tabs } from "expo-router";
import { Ionicons } from "@expo/vector-icons";
import { cores } from "../src/styles/cores";

export default function Layout() {
  return (
    <Tabs
      screenOptions={{
        headerShown: false,
        tabBarActiveTintColor: cores.primario,
        tabBarInactiveTintColor: "#94A3B8",
        tabBarStyle: {
          backgroundColor: cores.card,
          borderTopColor: "#1F2937",
          borderTopWidth: 1,
          height: 65,
          paddingBottom: 8,
          paddingTop: 8,
        },
        tabBarLabelStyle: {
          fontSize: 11,
          fontWeight: "600",
        },
      }}
    >
      <Tabs.Screen
        name="index"
        options={{
          title: "Início",
          tabBarIcon: ({ color, size }) => (
            <Ionicons name="home-outline" size={size} color={color} />
          ),
        }}
      />

      <Tabs.Screen
        name="exercicios"
        options={{
          title: "Exercícios",
          tabBarIcon: ({ color, size }) => (
            <Ionicons name="fitness-outline" size={size} color={color} />
          ),
        }}
      />

      <Tabs.Screen
        name="biblia"
        options={{
          title: "Bíblia",
          tabBarIcon: ({ color, size }) => (
            <Ionicons name="book-outline" size={size} color={color} />
          ),
        }}
      />

      <Tabs.Screen
        name="musica"
        options={{
          title: "Música",
          tabBarIcon: ({ color, size }) => (
            <Ionicons name="musical-notes-outline" size={size} color={color} />
          ),
        }}
      />

      <Tabs.Screen
        name="listaExercicios"
        options={{
          href: null,
        }}
      />

      <Tabs.Screen
        name="modal"
        options={{
          href: null,
        }}
      />

      <Tabs.Screen
        name="(tabs)"
        options={{
          href: null,
        }}
      />
    </Tabs>
  );
}
