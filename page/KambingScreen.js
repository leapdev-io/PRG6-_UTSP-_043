import React, { useState } from "react";
import { View, Text, TextInput, TouchableOpacity, Alert } from "react-native";
import api from "../api/api";
import { styles } from "../styles/FarmStyle";

export default function KambingScreen({ navigation }) {
  const [pemilikHewan, setPemilikHewan] = useState("");
  const [kandangHewan, setKandangHewan] = useState("");
  const [beratHewan, setBeratHewan] = useState("");

  const simpan = async () => {
    if (!pemilikHewan || !kandangHewan || !beratHewan) {
      Alert.alert("Info", "data wajib diisi");
      return;
    }

    try {
      await api.post(`/api/farms/Jenis/${refreshJenis}`, {
        pemilikHewan,
        jenisHewan: "Kambing",
        kandangHewan,
        beratHewan: parseInt(beratHewan),
      });

      Alert.alert("Sukses", "Data kambing ditambah");
      navigation.navigate("Detail", { refreshJenis: "kambing" });
    } catch (error) {
      Alert.alert("Error", "Gagal tambah data ");
      console.log(error);
    }
  };

  return (
    <View style={styles.screen}>
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.goBack()}>
          <Text style={styles.back}>←</Text>
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Farm Apps 043</Text>
      </View>

      <Text style={styles.label}>Pemilik</Text>
      <TextInput
        style={styles.input}
        value={pemilikHewan}
        onChangeText={setPemilikHewan}
      />

      <Text style={styles.label}>Jenis Hewan</Text>
      <TextInput style={styles.input} value="Kambing" editable={false} />

      <Text style={styles.label}>Kandang</Text>
      <TextInput
        style={styles.input}
        value={kandangHewan}
        onChangeText={setKandangHewan}
      />

      <Text style={styles.label}>Berat</Text>
      <TextInput
        style={styles.input}
        value={beratHewan}
        onChangeText={setBeratHewan}
        keyboardType="numeric"
      />

      <Text style={styles.label}>Harga Rp</Text>
      <TextInput
        style={styles.input}
        value={beratHewan ? String(parseInt(beratHewan || 0) * 600) : ""}
        editable={false}
      />

      <TouchableOpacity
        style={[styles.button, styles.bottomRightButton]}
        onPress={simpan}
      >
        <Text style={styles.buttonText}>+ Add Data</Text>
      </TouchableOpacity>
    </View>
  );
}
