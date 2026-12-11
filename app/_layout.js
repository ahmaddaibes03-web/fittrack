import { Stack } from "expo-router";
import { Text, Platform } from "react-native";
import { useFonts } from "expo-font";

import { MarckScript_400Regular } from "@expo-google-fonts/marck-script";

import { Andika_400Regular, Andika_700Bold } from "@expo-google-fonts/andika";

import { AuthProvider } from "../context/AuthContext";
import { Yukleniyor } from "../components/UI";

export default function RootLayout() {
  const [fontsLoaded, error] = useFonts(
    Platform.OS === "web"
      ? {}
      : {
          MarckScript_400Regular,
          Andika_400Regular,
          Andika_700Bold,
        },
  );

  if (Platform.OS !== "web") {
    if (error) {
      return <Text>Fontlar yüklenemedi.</Text>;
    }

    if (!fontsLoaded) {
      return <Yukleniyor />;
    }
  }

  return (
    <AuthProvider>
      <Stack screenOptions={{ headerShown: false }}>
        <Stack.Screen name="index" />
        <Stack.Screen name="(auth)" />
        <Stack.Screen name="(main)" />
      </Stack>
    </AuthProvider>
  );
}
