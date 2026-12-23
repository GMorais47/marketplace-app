import { api } from "@/service/api";
import { createContext, ReactNode, useContext, useEffect, useMemo, useState } from "react"
import Toast from "react-native-toast-message";
import * as SecureStore from 'expo-secure-store';
import { useRouter } from "expo-router";

interface AuthContext {
    usuario: null | object,
    token: string | null,
    isLogado: boolean,
    login: (formData: FormData) => Promise<void>,
    registro: (formData: FormData) => Promise<void>,
    logout: () => Promise<void>
}

const Context = createContext<AuthContext>(null!);

const TOKEN_KEY = "TOKEN"

export default function AuthProvider({ children }: Readonly<{ children: ReactNode }>) {
    const router = useRouter();
    const [usuario, setUsuario] = useState<object | null>(null);
    const [token, setToken] = useState<string | null>(null);
    const isLogado = useMemo(() => !!(usuario && token), [usuario, token]);

    const login = async (formData: FormData) => {
        const email = formData.get("email");
        const senha = formData.get("senha");

        const body = JSON.stringify({
            email,
            senha
        })

        const response = await api.post<{ token: string }>("/auth", body);
        console.log(response.data)

        await SecureStore.setItemAsync(TOKEN_KEY, response.data!.token);

        setToken(response.data!.token);
        setUsuario({})

        router.replace("/(app)/(publico)")
    }

    const registro = async (formData: FormData) => {
        const nome = formData.get("nome");
        const email = formData.get("email");
        const senha = formData.get("senha");
        const documento = formData.get("documento");
        const dataNascimento = formData.get("dataNascimento")!.toString();
        const telefone = formData.get("telefone");
        const endereco = JSON.parse(formData.get("endereco")?.toString() || "");

        const nascimento = dataNascimento
            .slice(0, 8)
            .replace(/(\d{2})(\d)/, "$1/$2")
            .replace(/(\d{2})(\d)/, "$1/$2")

        const body = JSON.stringify({
            nome,
            email,
            senha,
            documento,
            dataNascimento: nascimento,
            telefone,
            endereco
        })

        const response = await api.post<{ id: string, nome: string }>("/usuarios/clientes", body);
        if (!response.status) {
            Toast.show({
                type: "error",
                text1: "Não foi possível realizar o registro!",
                text2: response.mensagem
            })
            return;
        }

        await login(formData)
    }

    const logout = async () => {
        setUsuario(null)
        setToken(null)
        router.replace("/(app)/(publico)")
        await SecureStore.deleteItemAsync(TOKEN_KEY);
    }

    const sso = async () => {
        try {
            const token = await SecureStore.getItemAsync(TOKEN_KEY)

            if (!token) return;

            setToken(token);
            setUsuario({});

        } catch (error) {
            await SecureStore.deleteItemAsync(TOKEN_KEY)
        }
    }

    useEffect(() => { sso() }, [])

    return (
        <Context.Provider value={{ usuario, token, isLogado, login, registro, logout }}>
            {children}
        </Context.Provider>
    )
}

export function useAuth() {
    const context = useContext(Context);
    if (!context) throw new Error("O useAuth deve ser utilizado dentro do AuthProvider")
    return context
}