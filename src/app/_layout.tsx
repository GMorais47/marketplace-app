import AuthProvider, { useAuth } from "@/context/auth";
import DataProvider from "@/context/data";
import { Stack, useRouter, useSegments } from "expo-router";
import { useEffect } from "react";
import Toast from "react-native-toast-message";

function Router() {
  const { isLogado } = useAuth()

  const segments = useSegments();
  const router = useRouter();

  useEffect(() => {
    console.info(`[DIRETORIO] ${segments.join("/")}`);

    const isAuth = segments[0] === "(auth)";

    if (isLogado && isAuth) {
      router.replace("/(app)/(publico)")
    }

  }, [isLogado, segments])

  return (
    <Stack screenOptions={{ headerShown: false }}>
      <Stack.Screen name="(auth)" />
      <Stack.Screen name="(app)" />
    </Stack>
  )
}

export default function RootLayout() {
  return (
    <DataProvider>
      <AuthProvider>
        <Router />
        <Toast />
      </AuthProvider>
    </DataProvider>
  )
}