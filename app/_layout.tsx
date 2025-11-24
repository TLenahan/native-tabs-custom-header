import { Stack } from "expo-router";
import { View, Text } from "react-native";

// Height is set to 30 so you can still see the tab bar. Matching the height of the default header pushes the tab bar out of the viewport
const CustomHeader = () => {
  return (
    <View style={{ height: 30, backgroundColor: "red" }}>
      <Text>Custom Header</Text>
    </View>
  );
};

export default function BaseLayout() {
  return (
    <Stack>
      <Stack.Screen name="(tabs)" />
      <Stack.Screen
        name="(tabs-with-custom-header)"
        options={{ header: () => <CustomHeader /> }}
      />
    </Stack>
  );
}
