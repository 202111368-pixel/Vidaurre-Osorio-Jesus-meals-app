// screens/ChatScreen.js
import React, { useState } from "react";
import {
  View,
  Text,
  StyleSheet,
  FlatList,
  TextInput,
  Pressable,
  Image,
  KeyboardAvoidingView,
  Platform,
} from "react-native";

import { Ionicons } from "@expo/vector-icons";
import Colors from "../constants/Colors";

// IA (Gemini)
import { askMealsAssistant } from "../store/config/services/googleAiClient";

function ChatScreen() {
  const [messages, setMessages] = useState([
    {
      id: "welcome",
      from: "bot",
      text: "Hola! Bienvenido al chat de Comidas Peruanas. ¿En qué puedo ayudarte?",
      meal: null,
      time: new Date().toLocaleTimeString("es-PE", {
        hour: "2-digit",
        minute: "2-digit",
      }),
    },
  ]);

  const [input, setInput] = useState("");
  const [sending, setSending] = useState(false);

  async function handleSend() {
    const text = input.trim();
    if (!text || sending) return;

    const time = new Date().toLocaleTimeString("es-PE", {
      hour: "2-digit",
      minute: "2-digit",
    });

    const userMsg = {
      id: `u-${Date.now()}`,
      from: "user",
      text,
      meal: null,
      time,
    };

    setInput("");
    setMessages((curr) => [...curr, userMsg]);
    setSending(true);

    try {
      // Llamada REAL a Gemini
      const { message, meal } = await askMealsAssistant(text);

      const botMsg = {
        id: `b-${Date.now()}`,
        from: "bot",
        text: message,
        meal: meal,
        time: new Date().toLocaleTimeString("es-PE", {
          hour: "2-digit",
          minute: "2-digit",
        }),
      };

      setMessages((curr) => [...curr, botMsg]);
    } catch (error) {
      setMessages((curr) => [
        ...curr,
        {
          id: `err-${Date.now()}`,
          from: "bot",
          text: "Ocurrió un error al procesar tu mensaje. Intenta de nuevo ✨",
          meal: null,
          time: new Date().toLocaleTimeString("es-PE", {
            hour: "2-digit",
            minute: "2-digit",
          }),
        },
      ]);
    } finally {
      setSending(false);
    }
  }

  function renderMessage({ item }) {
    const isUser = item.from === "user";

    return (
      <View
        style={[
          styles.row,
          isUser ? styles.rowRight : styles.rowLeft,
        ]}
      >
        <View
          style={[
            styles.bubble,
            isUser ? styles.userBubble : styles.botBubble,
          ]}
        >
          <Text
            style={[
              styles.bubbleText,
              isUser && { color: "white" },
            ]}
          >
            {item.text}
          </Text>

          <Text style={styles.timeText}>{item.time}</Text>

          {/* Si Gemini mandó una comida */}
          {item.meal && (
            <View style={styles.mealCard}>
              {item.meal.imageUrl ? (
                <Image
                  source={{ uri: item.meal.imageUrl }}
                  style={styles.mealImage}
                  resizeMode="cover"
                />
              ) : null}

              <Text style={styles.mealTitle}>{item.meal.name}</Text>
              <Text style={styles.mealDesc} numberOfLines={3}>
                {item.meal.description}
              </Text>

              <View style={styles.tagsRow}>
                <View style={styles.tag}>
                  <Text style={styles.tagText}>
                    {item.meal.duration} min
                  </Text>
                </View>
                <View style={styles.tag}>
                  <Text style={styles.tagText}>
                    {item.meal.difficulty}
                  </Text>
                </View>
                <View style={styles.tag}>
                  <Text style={styles.tagText}>
                    {item.meal.priceLevel}
                  </Text>
                </View>
              </View>
            </View>
          )}
        </View>
      </View>
    );
  }

  return (
    <KeyboardAvoidingView
      style={styles.container}
      behavior={Platform.OS === "ios" ? "padding" : undefined}
      keyboardVerticalOffset={80}
    >
      <FlatList
        data={messages}
        keyExtractor={(item) => item.id}
        renderItem={renderMessage}
        contentContainerStyle={styles.listContent}
      />

      {/* Barra inferior */}
      <View style={styles.inputBar}>
        <TextInput
          style={styles.input}
          placeholder="Escribe un mensaje..."
          value={input}
          onChangeText={setInput}
          editable={!sending}
        />

        <Pressable
          style={styles.sendButton}
          onPress={handleSend}
        >
          <Ionicons name="send" size={22} color="white" />
        </Pressable>
      </View>
    </KeyboardAvoidingView>
  );
}

export default ChatScreen;

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: Colors.backgroundLight },
  listContent: { padding: 12, paddingBottom: 8 },
  row: { marginVertical: 4 },
  rowLeft: { alignItems: "flex-start" },
  rowRight: { alignItems: "flex-end" },
  bubble: {
    maxWidth: "80%",
    borderRadius: 16,
    paddingHorizontal: 12,
    paddingVertical: 8,
  },
  userBubble: { backgroundColor: Colors.primary },
  botBubble: { backgroundColor: "#eee" },
  bubbleText: { color: "#000", fontSize: 15 },
  timeText: {
    fontSize: 10,
    color: "#666",
    alignSelf: "flex-end",
    marginTop: 2,
  },
  mealCard: {
    marginTop: 8,
    borderRadius: 12,
    overflow: "hidden",
    backgroundColor: "#fff",
    elevation: 2,
  },
  mealImage: { width: "100%", height: 150 },
  mealTitle: {
    fontSize: 16,
    fontWeight: "bold",
    marginTop: 8,
    marginHorizontal: 8,
  },
  mealDesc: {
    fontSize: 13,
    color: "#666",
    marginHorizontal: 8,
    marginBottom: 4,
  },
  tagsRow: {
    flexDirection: "row",
    paddingHorizontal: 8,
    marginBottom: 6,
    gap: 6,
  },
  tag: {
    paddingHorizontal: 8,
    paddingVertical: 3,
    borderRadius: 10,
    backgroundColor: Colors.backgroundLight,
  },
  tagText: { fontSize: 11, color: "#444" },
  inputBar: {
    flexDirection: "row",
    alignItems: "center",
    padding: 8,
    borderTopWidth: 1,
    borderColor: "#ddd",
    backgroundColor: "#fff",
  },
  input: {
    flex: 1,
    borderRadius: 20,
    borderWidth: 1,
    borderColor: "#ccc",
    paddingHorizontal: 12,
    paddingVertical: 6,
    marginRight: 8,
    backgroundColor: "white",
  },
  sendButton: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: Colors.primary,
    alignItems: "center",
    justifyContent: "center",
  },
});
