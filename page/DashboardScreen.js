import React from "react";
import { View, Text, TouchableOpacity } from "react-native";
import { styles, colors } from "../styles/FarmStyle";

export default function DashboardScreen({ navigation }) {
  return (
    <View style={styles.screen}>
      <View style={styles.header}>
        <Text style={styles.headerTitle}>Farm Apps 043</Text>
      </View>

      <Text style={styles.sectionTitle}>Dashboard</Text>

      <View style={styles.row}>
        <TouchableOpacity
          style={[styles.dashboardCard, { backgroundColor: colors.blue }]}
          onPress={() => navigation.navigate("Sapi")}
        >
          <Text style={styles.dashboardText}>10 Ekor</Text>
          <Text style={styles.dashboardSub}>Total Hewan</Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={[styles.dashboardCard, { backgroundColor: colors.orange }]}
        >
          <Text style={styles.dashboardText}>Rp 500.00</Text>
          <Text style={styles.dashboardSub}>Total Assets</Text>
        </TouchableOpacity>
      </View>

      <View style={styles.row}>
        <TouchableOpacity
          style={[styles.dashboardCard, { backgroundColor: colors.orange }]}
          onPress={() => navigation.navigate("Sapi")}
        >
          <Text style={styles.dashboardText}>Sapi</Text>
          <Text style={styles.dashboardSub}>Jenis Ternak</Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={[styles.dashboardCard, { backgroundColor: colors.blue }]}
          onPress={() => navigation.navigate("Domba")}
        >
          <Text style={styles.dashboardText}>Rp 300.00</Text>
          <Text style={styles.dashboardSub}>Harga Ternak</Text>
        </TouchableOpacity>
      </View>

      <Text style={styles.sectionTitle}>Feature</Text>

      <View style={styles.row}>
        <TouchableOpacity
          style={[
            styles.smallButton,
            { flex: 1, backgroundColor: "transparent" },
          ]}
          onPress={() => navigation.navigate("Sapi")}
        >
          <Text style={styles.buttonText}>Sapi</Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={[
            styles.smallButton,
            { flex: 1, backgroundColor: "transparent" },
          ]}
          onPress={() => navigation.navigate("Domba")}
        >
          <Text style={styles.buttonText}>Domba</Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={[
            styles.smallButton,
            { flex: 1, backgroundColor: "transparent" },
          ]}
          onPress={() => navigation.navigate("Kambing")}
        >
          <Text style={styles.buttonText}>Kambing</Text>
        </TouchableOpacity>
      </View>

      <Text style={styles.sectionTitle}>Form Data</Text>

      <TouchableOpacity
        style={styles.smallButton}
        onPress={() => navigation.navigate("Detail")}
      >
        <Text style={styles.buttonText}>+Add Data</Text>
      </TouchableOpacity>

      <Text style={styles.sectionTitle}>Color Paletes</Text>

      <View style={styles.row}>
        <View
          style={[
            styles.smallButton,
            { flex: 1, backgroundColor: colors.blue },
          ]}
        >
          <Text style={styles.buttonText}>#159ACF</Text>
        </View>
        <View
          style={[
            styles.smallButton,
            { flex: 1, backgroundColor: colors.orange },
          ]}
        >
          <Text style={styles.buttonText}>#E8735C</Text>
        </View>
        <View
          style={[
            styles.smallButton,
            { flex: 1, backgroundColor: colors.green },
          ]}
        >
          <Text style={styles.buttonText}>#CAEFEA</Text>
        </View>
      </View>

      <Text style={{ textAlign: "center", marginTop: 25, fontStyle: "italic" }}>
        Welcome alif !
      </Text>
    </View>
  );
}
