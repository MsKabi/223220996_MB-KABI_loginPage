import React, { useState } from "react";
import { View, Text, TextInput, TouchableOpacity, StyleSheet, KeyboardAvoidingView, Platform } from "react-native";

export default function App() {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [message, setMessage] = useState("");
  const [status, setStatus] = useState(null);

  const handleLogin = () => {f
    if (username.trim().length === 0 || password.trim().length === 0) {
      setStatus("error");
      setMessage("❌ Please enter both username and password.");
    } else if (username === "admin" && password === "1234") {
      setStatus("success");
      setMessage("✅ Login successful!");
    } else {
      setStatus("error");
      setMessage("❌ Invalid credentials. Try again.");
    }
  };

  const messageStyle = [
    styles.message,
    status === "success" ? { color: "green" } : status === "error" ? { color: "red" } : {}
  ];

  return (
    <KeyboardAvoidingView behavior={Platform.select({ ios: "padding", android: undefined })} style={styles.container}>
      <View style={styles.card}>
        <Text style={styles.title}>Welcome, please log in</Text>
        <TextInput
          placeholder="Username"
          placeholderTextColor="#888"
          value={username}
          onChangeText={setUsername}
          autoCapitalize="none"
          style={styles.input}
        />
        <TextInput
          placeholder="Password"
          placeholderTextColor="#888"
          value={password}
          onChangeText={setPassword}
          secureTextEntry
          style={styles.input}
        />
        <TouchableOpacity onPress={handleLogin} style={styles.button}>
          <Text style={styles.buttonText}>Login</Text>
        </TouchableOpacity>
        <Text style={messageStyle}>{message}</Text>
      </View>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, justifyContent: "center", alignItems: "center", padding: 24, backgroundColor: "#f5f6fa" },
  card: { width: "100%", maxWidth: 420, backgroundColor: "#fff", borderRadius: 12, padding: 20, elevation: 3, shadowColor: "#000", shadowOffset: { width: 0, height: 2 }, shadowOpacity: 0.1, shadowRadius: 4 },
  title: { fontSize: 20, fontWeight: "600", textAlign: "center", marginBottom: 16 },
  input: { borderWidth: 1, borderColor: "#ccc", borderRadius: 8, padding: 12, marginBottom: 12 },
  button: { backgroundColor: "#2e86de", paddingVertical: 12, borderRadius: 8, alignItems: "center", marginTop: 4 },
  buttonText: { color: "#fff", fontSize: 16, fontWeight: "600" },
  message: { textAlign: "center", marginTop: 12, fontSize: 16 }
});
