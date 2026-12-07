import { Stack } from "expo-router";

export default function RootLayout() {
  return (
    <Stack>
      <Stack.Screen name="index" options={{ title: "Home" }} />
      <Stack.Screen name="ass1" options={{ title: "Assignment 1" }} />
      <Stack.Screen name="ass2" options={{ title: "Assignment 2" }} />
      <Stack.Screen name="ass3" options={{ title: "Assignment 3" }} />
      <Stack.Screen name="ass4" options={{ title: "Assignment 4" }} />
      <Stack.Screen
        name="tabs"
        options={{
          title: "Assignment 2",
          headerShown: true,
        }}
      />
    </Stack>
  );
}
