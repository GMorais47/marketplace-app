import AuthProvider, { useAuth } from "@/context/auth";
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
      router.replace("/(app)")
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
    <AuthProvider>
      <Router />
      <Toast /> 
    </AuthProvider>
  )
}