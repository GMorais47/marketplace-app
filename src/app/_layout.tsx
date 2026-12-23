import AuthProvider, { useAuth } from "@/context/auth";
import CarrinhoProvider, { useCarrinho } from "@/context/carrinho";
import DataProvider from "@/context/data";
import { Stack, useRouter, useSegments } from "expo-router";
import { useEffect } from "react";
import Toast from "react-native-toast-message";

function Router() {
  const { isLogado } = useAuth();

  const segments = useSegments();
  const router = useRouter();

  useEffect(() => {
    console.info(`[DIRETORIO] ${segments.join("/")}`);

    const isAuth = segments[0] === "(auth)";
    const isCheckout = segments[0] === "checkout";

    if (isLogado && isAuth) {
      router.replace("/(app)/(publico)")
    }

    if(!isLogado && isCheckout) {
      router.push("/(auth)/login")
    }

  }, [isLogado, segments])

  return (
    <Stack screenOptions={{ headerShown: false }}>
      <Stack.Screen name="(app)" />
      <Stack.Screen name="(auth)" />
      <Stack.Screen name="checkout" />
    </Stack>
  )
}

export default function RootLayout() {
  return (
    <DataProvider>
      <CarrinhoProvider>
        <AuthProvider>
          <Router />
          <Toast />
        </AuthProvider>
      </CarrinhoProvider>
    </DataProvider>
  )
}