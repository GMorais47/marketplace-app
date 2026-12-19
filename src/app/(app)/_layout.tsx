import { useAuth } from "@/context/auth";
import { Tabs } from "expo-router";

export default function () {
    const { isLogado } = useAuth();

    return (
        <Tabs>
            <Tabs.Screen name="(publico)" options={{ tabBarLabel: "Início", headerShown: false }} />
            {isLogado && (<Tabs.Screen name="favorito" options={{ tabBarLabel: "Favoritos" }} />)}
            <Tabs.Screen name="carrinho" options={{ tabBarLabel: "Carrinho" }} />
            <Tabs.Screen name="perfil" options={{ tabBarLabel: "Perfil" }} />
        </Tabs>
    )
}