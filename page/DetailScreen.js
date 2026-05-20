import React, { useCallback, useState } from "react";
import {
  View,
  Text,
  TouchableOpacity,
  FlatList,
  Alert,
  TextInput,
} from "react-native";
import { useFocusEffect } from "@react-navigation/native";
import api from "../api/api";
import { styles } from "../styles/FarmStyle";

export default function DetailScreen({ navigation, route }) {
  const [data, setData] = useState([]);
  const [selected, setSelected] = useState(null);

  const refreshJenis = route.params?.refreshJenis;

  const getData = async () => {
    try {
      let url = "/api/farms";

      if (refreshJenis) {
        url = `/api/farms/Jenis/${refreshJenis}`;
      }

      const response = await api.get(url);
      setData(response.data);
    } catch (error) {
      Alert.alert("Error", "Gagal mengambil data");
      console.log(error);
    }
  };

  useFocusEffect(
    useCallback(() => {
      getData();
    }, [refreshJenis]),
  );

  const hapus = async () => {
    if (!selected) return;

    try {
      await api.delete(`/api/farms/${selected.idHewan}`);
      Alert.alert("Sukses", "Data dihapus");
      setSelected(null);
      getData();
    } catch (error) {
      Alert.alert("Error", "Gagal hapus data");
      console.log(error);
    }
  };

  if (selected) {
    return (
      <View style={styles.screen}>
        <View style={styles.header}>
          <TouchableOpacity onPress={() => setSelected(null)}>
            <Text style={styles.back}>←</Text>
          </TouchableOpacity>
          <Text style={styles.headerTitle}>Farm Apps 043</Text>
        </View>

        <Text style={styles.label}>Id</Text>
        <TextInput
          style={styles.input}
          value={String(selected.idHewan)}
          editable={false}
        />

        <Text style={styles.label}>Jenis Hewan</Text>
        <TextInput
          style={styles.input}
          value={selected.jenisHewan}
          editable={false}
        />

        <Text style={styles.label}>Pemilik Hewan</Text>
        <TextInput
          style={styles.input}
          value={selected.pemilikHewan}
          editable={false}
        />

        <Text style={styles.label}>Kandang</Text>
        <TextInput
          style={styles.input}
          value={selected.kandangHewan}
          editable={false}
        />

        <Text style={styles.label}>Berat</Text>
        <TextInput
          style={styles.input}
          value={String(selected.beratHewan)}
          editable={false}
        />

        <Text style={styles.label}>Harga Rp</Text>
        <TextInput
          style={styles.input}
          value={String(selected.hargaHewan)}
          editable={false}
        />

        <TouchableOpacity style={styles.deleteButton} onPress={hapus}>
          <Text style={styles.buttonText}>Delete</Text>
        </TouchableOpacity>
      </View>
    );
  }

  return (
    <View style={styles.screen}>
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.goBack()}>
          <Text style={styles.back}>←</Text>
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Category</Text>
      </View>

      <FlatList
        data={data}
        keyExtractor={(item) => item.idHewan.toString()}
        renderItem={({ item, index }) => (
          <TouchableOpacity
            style={styles.listItem}
            onPress={() => setSelected(item)}
          >
            <Text style={styles.number}>{index + 1}</Text>

            <View style={styles.itemContent}>
              <Text style={styles.itemOwner}>{item.pemilikHewan}</Text>
              <Text style={styles.itemText}>{item.kandangHewan}</Text>
              <Text style={styles.itemPrice}>Rp {item.hargaHewan}</Text>
            </View>
          </TouchableOpacity>
        )}
      />

      <Text style={styles.sectionTitle}>Information</Text>
      <Text style={{ fontSize: 11 }}>Sapi sort by pemilikHewan asc</Text>
      <Text style={{ fontSize: 11 }}>Domba sort by kandangHewan asc</Text>
      <Text style={{ fontSize: 11 }}>Kambing sort by hargaHewan desc</Text>
    </View>
  );
}
