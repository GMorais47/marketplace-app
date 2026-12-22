import { api } from "@/service/api";
import { createContext, ReactNode, useCallback, useContext, useEffect, useState } from "react"

interface DataContext {
    categorias: Categoria[],
    getCategorias: () => Promise<void>
}

const Context = createContext<DataContext>(null!);

export default function DataProvider({ children }: Readonly<{ children: ReactNode }>) {
    const [categorias, setCategorias] = useState<Categoria[]>([]);

    const getCategorias = useCallback(async () => {
        try {
            const response = await api.get<Categoria[]>("/categorias");
            setCategorias(response.data!)
        } catch (error) {
            setCategorias([])
        }
    }, [])

    useEffect(() => {
        getCategorias()
    }, [])

    return (
        <Context.Provider value={{
            categorias, getCategorias
        }}>
            {children}
        </Context.Provider>
    )
}

export function useData() {
    const context = useContext(Context);
    if (!context) throw Error("O useData deve ser utilizado dentro do DataProvider")
    return context
}