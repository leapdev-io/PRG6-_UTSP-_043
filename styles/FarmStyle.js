import { StyleSheet } from "react-native";

export const colors = {
  bg: "#d8d3b8",
  border: "#111",
  blue: "#2f9bc7",
  orange: "#d9674f",
  green: "#a7d7ce",
  red: "#e60000",
  text: "#111",
};

export const styles = StyleSheet.create({
  screen: {
    flex: 1,
    backgroundColor: colors.bg,
    paddingHorizontal: 18,
    paddingTop: 18,
  },

  header: {
    borderBottomWidth: 1.5,
    borderBottomColor: colors.border,
    paddingBottom: 8,
    marginBottom: 12,
    flexDirection: "row",
    alignItems: "center",
  },

  back: {
    fontSize: 32,
    fontWeight: "bold",
    marginRight: 10,
  },

  headerTitle: {
    flex: 1,
    textAlign: "center",
    fontWeight: "bold",
    fontStyle: "italic",
    fontSize: 16,
  },

  title: {
    fontSize: 18,
    fontWeight: "bold",
    marginBottom: 12,
  },

  label: {
    fontSize: 15,
    fontWeight: "bold",
    marginTop: 8,
    marginBottom: 4,
  },

  input: {
    borderWidth: 1.5,
    borderColor: colors.border,
    borderRadius: 4,
    height: 38,
    paddingHorizontal: 8,
    backgroundColor: "transparent",
    color: colors.text,
  },

  button: {
    borderWidth: 1.5,
    borderColor: colors.border,
    backgroundColor: colors.green,
    paddingVertical: 8,
    paddingHorizontal: 18,
    borderRadius: 4,
    alignItems: "center",
  },

  buttonText: {
    fontWeight: "bold",
    fontSize: 13,
  },

  smallButton: {
    borderWidth: 1.2,
    borderColor: colors.border,
    backgroundColor: colors.green,
    paddingVertical: 6,
    borderRadius: 3,
    alignItems: "center",
  },

  bottomRightButton: {
    alignSelf: "flex-end",
    marginTop: 18,
    width: 130,
  },

  deleteButton: {
    backgroundColor: colors.red,
    borderWidth: 1.5,
    borderColor: colors.border,
    paddingVertical: 9,
    borderRadius: 5,
    alignItems: "center",
    alignSelf: "flex-end",
    width: 130,
    marginTop: 14,
  },

  card: {
    borderWidth: 1.5,
    borderColor: colors.border,
    borderRadius: 4,
    padding: 12,
    marginBottom: 10,
  },

  row: {
    flexDirection: "row",
    justifyContent: "space-between",
    gap: 10,
  },

  dashboardCard: {
    flex: 1,
    height: 70,
    borderWidth: 1.5,
    borderColor: colors.border,
    borderRadius: 6,
    justifyContent: "center",
    alignItems: "center",
    margin: 6,
  },

  dashboardText: {
    fontWeight: "bold",
    color: "#fff",
  },

  dashboardSub: {
    fontSize: 10,
    color: "#fff",
    marginTop: 4,
  },

  sectionTitle: {
    fontWeight: "bold",
    marginTop: 12,
    marginBottom: 8,
  },

  listItem: {
    borderBottomWidth: 1,
    borderBottomColor: colors.border,
    paddingVertical: 8,
    flexDirection: "row",
  },

  number: {
    width: 28,
    fontWeight: "bold",
    fontSize: 20,
  },

  itemContent: {
    flex: 1,
  },

  itemOwner: {
    fontSize: 17,
    fontWeight: "bold",
  },

  itemText: {
    fontStyle: "italic",
    textDecorationLine: "underline",
  },

  itemPrice: {
    fontSize: 12,
  },
});
