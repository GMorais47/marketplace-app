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

    const isPublico = segments[0] === "(publico)";
    const isAuth = segments[1] === "(auth)";

    if (!isLogado && !isPublico) {
      router.replace("/(publico)/(auth)/login");
    }

    if (isLogado && isAuth) {
      router.replace("/(publico)/(content)")
    }

  }, [isLogado, segments])

  return (
    <Stack screenOptions={{ headerShown: false }}>
      <Stack.Screen name="(publico)" />
      <Stack.Screen name="(privado)" />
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