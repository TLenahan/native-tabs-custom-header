import { Button, View, Text, StyleSheet } from "react-native";

import { useRouter } from "expo-router";

export default function Tab() {
  const router = useRouter();

  return (
    <View style={styles.container}>
      <Text>HOME</Text>
      <Button
        title="Navigate to tabs with default header"
        onPress={() => router.navigate("(tabs)")}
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
