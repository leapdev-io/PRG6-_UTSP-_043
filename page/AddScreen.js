import React, { useState } from "react";
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
} from "react-native";
import api from "../api/api";

export default function AddScreen({ navigation }) {
  const [buildingName, setBuildingName] = useState("");
  const [buildingType, setBuildingType] = useState("");
  const [location, setLocation] = useState("");
  const [buildingArea, setBuildingArea] = useState("");

  const addData = async () => {
    try {
      await api.post("/buildings", {
        buildingName,
        buildingType,
        location,
        buildingArea: parseInt(buildingArea),
      });

      alert("Data berhasil ditambahkan");
      navigation.navigate("Dashboard");
    } catch (err) {
      console.log(err);
      alert("Gagal tambah data");
    }
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Farm Apps 043</Text>

      <Text>Pemilik</Text>
      <TextInput
        style={styles.input}
        value={buildingName}
        onChangeText={setBuildingName}
      />

      <Text>Jenis Hewan</Text>
      <TextInput
        style={styles.input}
        value={buildingType}
        onChangeText={setBuildingType}
        placeholder="Sapi, Kambing, Domba"
      />

      <Text>Kandang</Text>
      <TextInput
        style={styles.input}
        value={location}
        onChangeText={setLocation}
      />

      <Text>Berat</Text>
      <TextInput
        style={styles.input}
        value={buildingArea}
        onChangeText={setBuildingArea}
        keyboardType="numeric"
      />

      <Text>Harga Rp</Text>
      <TextInput
        style={styles.input}
        value={buildingArea}
        onChangeText={setBuildingArea}
        keyboardType="numeric"
      />

      <TouchableOpacity style={styles.button} onPress={addData}>
        <Text>+ Add Data</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 25,
  },

  title: {
    textAlign: "center",
    fontWeight: "bold",
    marginBottom: 20,
  },

  input: {
    borderWidth: 1,
    padding: 10,
    marginBottom: 12,
    borderRadius: 5,
  },

  button: {
    borderWidth: 1,
    padding: 12,
    alignItems: "center",
    marginTop: 10,
  },
});
