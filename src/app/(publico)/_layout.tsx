import { Stack } from "expo-router";

export default function PublicoLayout() {
    return (
        <Stack screenOptions={{ headerShown: false }}>
            <Stack.Screen name="(auth)" />
            <Stack.Screen name="(content)" />
        </Stack>
    )
}