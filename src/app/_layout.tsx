import { Stack, useRouter, useSegments } from "expo-router";
import { useEffect } from "react";

function Router() {
  const usuario: null = null;

  const segments = useSegments();
  const router = useRouter();

  useEffect(() => {

    const isPublico = segments[0] === "(publico)";
    const isAuth = segments[1] === "(auth)";

    if (!usuario && !isPublico) {
      router.replace("/(publico)/(auth)");
    }
    
    if(usuario && isAuth){
      router.replace("/(publico)/(content)")
    }

  }, [usuario, segments])

  return (
    <Stack screenOptions={{ headerShown: false }}>
      <Stack.Screen name="(publico)" />
      <Stack.Screen name="(privado)" />
    </Stack>
  )
}

export default function RootLayout() {
  return (
    <Router />
  )
}