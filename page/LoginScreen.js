import React, { useState } from "react";
import { View, Text, TextInput, TouchableOpacity, Alert } from "react-native";
import { styles } from "../styles/FarmStyle";

export default function LoginScreen({ navigation }) {
  const [username, setUsername] = useState("alif");
  const [password, setPassword] = useState("123");

  const login = () => {
    if (!username || !password) {
      Alert.alert("Info", "username dan password wajib diisi");
      return;
    }

    navigation.replace("Dashboard");
  };

  const clear = () => {
    setUsername("");
    setPassword("");
  };

  return (
    <View style={styles.screen}>
      <View style={styles.header}>
        <Text style={styles.headerTitle}>Farm Apps 043</Text>
      </View>

      <Text style={styles.label}>Username</Text>
      <TextInput
        style={styles.input}
        value={username}
        onChangeText={setUsername}
      />

      <Text style={styles.label}>Password</Text>
      <TextInput
        style={styles.input}
        value={password}
        onChangeText={setPassword}
        secureTextEntry
      />

      <View style={{ flexDirection: "row", gap: 10, marginTop: 22 }}>
        <TouchableOpacity
          style={[styles.smallButton, { flex: 1 }]}
          onPress={login}
        >
          <Text style={styles.buttonText}>Login</Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={[
            styles.smallButton,
            { flex: 1, backgroundColor: "transparent" },
          ]}
          onPress={clear}
        >
          <Text style={styles.buttonText}>Clear</Text>
        </TouchableOpacity>
      </View>

      <Text style={styles.sectionTitle}>Information</Text>
      <Text style={{ fontSize: 11 }}>
        *All login user will be static and hard coded*
      </Text>
      <Text style={{ fontSize: 11 }}>
        *Use the asycronus storage to keep user data*
      </Text>
    </View>
  );
}
