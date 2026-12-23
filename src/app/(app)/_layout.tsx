import { useAuth } from "@/context/auth";
import { useCarrinho } from "@/context/carrinho";
import { Tabs } from "expo-router";

export default function () {
    const { isLogado } = useAuth();
    const { qtdTotal } = useCarrinho();
    return (
        <Tabs>
            <Tabs.Screen name="(publico)" options={{ tabBarLabel: "Início", headerShown: false }} />
            {isLogado && (<Tabs.Screen name="favorito" options={{ tabBarLabel: "Favoritos" }} />)}
            <Tabs.Screen name="carrinho" options={{
                headerShown: false,
                tabBarBadge: qtdTotal > 0 ? qtdTotal : undefined
            }} />
            <Tabs.Screen name="perfil" options={{ tabBarLabel: "Perfil" }} />
        </Tabs>
    )
}