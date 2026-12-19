import { useAuth } from "@/context/auth";
import { useRouter } from "expo-router";
import { Text, TouchableOpacity } from "react-native";

export default function () {
    const router = useRouter();
    const { isLogado, logout } = useAuth()

    return (
        <TouchableOpacity
            onPress={async () => {
                if (isLogado) {
                    await logout()
                } else {
                    router.replace("/(auth)/login")
                }
            }}
        >
            <Text>{isLogado ? "Logout" : "Login"}</Text>
        </TouchableOpacity>
    )
}