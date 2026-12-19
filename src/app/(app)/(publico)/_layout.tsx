import { Stack } from "expo-router";

export default function () {
    return (
        <Stack screenOptions={{ headerShown: false }}>
            <Stack.Screen name="index" options={{ title: "index" }} />
            {/* <Stack.Screen name="" options={{ title: "categoria" }} /> */}
            <Stack.Screen name="produto/[id]" />
            {/* <Stack.Screen name="" options={{ title: "vendedor" }} /> */}
        </Stack>
    )
}