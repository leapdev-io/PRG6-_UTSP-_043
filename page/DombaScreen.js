import React, { useState } from "react";
import { View, Text, TextInput, TouchableOpacity, Alert } from "react-native";
import api from "../api/api";
import { styles } from "../styles/FarmStyle";

export default function DombaScreen({ navigation }) {
  const [pemilikHewan, setPemilikHewan] = useState("");
  const [kandangHewan, setKandangHewan] = useState("");
  const [beratHewan, setBeratHewan] = useState("");

  const simpan = async () => {
    if (!pemilikHewan || !kandangHewan || !beratHewan) {
      Alert.alert("Info", "Semua data wajib diisi");
      return;
    }

    try {
      await api.post("/api/farms", {
        pemilikHewan,
        jenisHewan: "Domba",
        kandangHewan,
        beratHewan: parseInt(beratHewan),
      });

      Alert.alert("Sukses", "Data domba berhasil ditambah");
      navigation.navigate("Detail", { refreshJenis: "domba" });
    } catch (error) {
      Alert.alert("Error", "Gagal tambah data domba");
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
      <TextInput style={styles.input} value="Domba" editable={false} />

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
        value={beratHewan ? String(parseInt(beratHewan || 0) * 750) : ""}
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
