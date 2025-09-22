import { Stack } from 'expo-router';
import "../global.css"

export default function AppLayout() {
  return (<Stack>
    <Stack.Screen name="index" options={{ title: "Home" }} />
    <Stack.Screen name="(tabs)" options={{ headerShown: false }} />
  </Stack>)
}
