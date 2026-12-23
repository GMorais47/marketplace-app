import { useCheckout } from "@/context/checkout";
import { Stack } from "expo-router";
import { Text } from "react-native";

export default function (){
    const {} = useCheckout()
    return (
        <Text>Checkout</Text>
    )
}