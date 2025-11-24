import { useRouter } from "expo-router";
import { View, Text, StyleSheet } from "react-native";

export default function Tab() {
  const router = useRouter();

  return (
    <View style={styles.container}>
      <Text>SETTINGS</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
  },
});
