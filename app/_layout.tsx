import { Stack } from "expo-router";
import { StatusBar } from "react-native";
import { SafeAreaProvider } from "react-native-safe-area-context"; 
import './globals.css';

export default function RootLayout() {
  return (
    <>
      <StatusBar hidden={true} />
      <Stack screenOptions={{ headerShown: false }}>
        <Stack.Screen
          name="(tabs)"
        />
        <Stack.Screen
          name="movies/[id]"
        />
        <Stack.Screen
          name="login"
        />
        <Stack.Screen
          name="signup"
        />
      </Stack>
    </>
  );
}