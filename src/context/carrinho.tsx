import { createContext, ReactNode, useContext, useEffect, useMemo, useState } from "react";
import * as SecureStore from "expo-secure-store";

interface CarrinhoContext {
    produtos: ProdutoCarrinho[],
    add: (produto: Produto, quantidade: number) => void,
    rem: (produto: Produto, quantidade: number) => void,
    qtdTotal: number; // volume
    total: number; // monetario
}

const Context = createContext<CarrinhoContext>(null!);

export default function CarrinhoProvider({ children }: Readonly<{ children: ReactNode }>) {
    const [produtos, setProdutos] = useState<ProdutoCarrinho[]>([]);
    const qtdTotal = useMemo(() => produtos.reduce((prev, curr) => prev + curr.quantidade, 0), [produtos]);
    const total = useMemo(() => produtos.reduce((prev, curr) => prev + (curr.preco * curr.quantidade), 0), [produtos]);

    const add = (produto: Produto, quantidade: number) => {
        setProdutos(prev => {
            const existe = prev.some(item => item.id === produto.id);

            if (existe) {
                return prev.map(item => item.id === produto.id ?
                    { ...item, quantidade: item.quantidade + quantidade } :
                    item
                )
            }

            return [...prev, { ...produto, quantidade }]
        })
        SecureStore.setItem("CART", JSON.stringify(produtos))
    }

    const rem = (produto: Produto, quantidade: number) => {
        setProdutos(prev => {
            return prev.reduce<ProdutoCarrinho[]>((acc, curr) => {
                if (curr.id === produto.id) {
                    const novaQtd = curr.quantidade - quantidade;

                    if (novaQtd >= 1) {
                        acc.push({ ...curr, quantidade: novaQtd })
                    }
                } else {
                    acc.push(curr)
                }

                return acc
            }, [])
        })
        SecureStore.setItem("CART", JSON.stringify(produtos))
    }

    const load = async () => {
        try {
            const temp = await SecureStore.getItemAsync("CART")
            if (!temp) return;
            setProdutos(JSON.parse(temp))
        } catch (error) {
            await SecureStore.deleteItemAsync("CART")
        }
    }

    useEffect(() => { load() }, [])

    return (
        <Context.Provider value={{
            produtos,
            add, rem,
            qtdTotal, total
        }}>
            {children}
        </Context.Provider>
    )
}
export function useCarrinho() {
    const context = useContext(Context);
    if (!context) throw Error("O useCarrinho deve ser utilizado dentro do CarrinhoProvider")
    return context
}