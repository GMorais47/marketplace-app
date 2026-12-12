import { createContext, ReactNode, useContext, useMemo, useState } from "react"

interface AuthContext {
    usuario: null | object,
    token: string | null,
    isLogado: boolean,
    login: (formData: FormData) => Promise<void>,
    logout: () => Promise<void>
}

const Context = createContext<AuthContext>(null!);

export default function AuthProvider({ children }: Readonly<{ children: ReactNode }>) {
    const [usuario, setUsuario] = useState<object | null>(null);
    const [token, setToken] = useState<string | null>(null);
    const isLogado = useMemo(() => !!(usuario && token), [usuario, token]);

    const login = async (formData: FormData) => {
        setUsuario({ id: "" })
        setToken("asdasd")
    }

    const logout = async () => {
        setUsuario(null)
        setToken(null)
    }

    return (
        <Context.Provider value={{ usuario, token, isLogado, login, logout }}>
            {children}
        </Context.Provider>
    )
}

export function useAuth() {
    const context = useContext(Context);
    if (!context) throw new Error("O useAuth deve ser utilizado dentro do AuthProvider")
    return context
}