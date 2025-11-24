import { Button, View, Text, StyleSheet } from "react-native";
import { useRouter } from "expo-router";

export default function Tab() {
  const router = useRouter();
  return (
    <View style={styles.container}>
      <Text>Tab Home</Text>

      <Button
        title="Navigate to tab with custom header"
        onPress={() => router.navigate("(tabs-with-custom-header)")}
      />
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
