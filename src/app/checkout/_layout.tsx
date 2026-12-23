import CheckoutProvider from "@/context/checkout";
import { Slot } from "expo-router";

export default function () {
    return (
        <CheckoutProvider>
            <Slot />
        </CheckoutProvider>
    )
}