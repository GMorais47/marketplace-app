import { createContext, ReactNode, useContext, useEffect, useMemo, useState } from "react";
import * as SecureStore from "expo-secure-store";
import { useCarrinho } from "./carrinho";

interface CheckoutContext { }

const Context = createContext<CheckoutContext>(null!);

export default function CheckoutProvider({ children }: Readonly<{ children: ReactNode }>) {
    const { produtos, total } = useCarrinho();

    return (
        <Context.Provider value={{}}>
            {children}
        </Context.Provider>
    )
}
export function useCheckout() {
    const context = useContext(Context);
    if (!context) throw Error("O useCheckout deve ser utilizado dentro do CheckoutProvider")
    return context
}