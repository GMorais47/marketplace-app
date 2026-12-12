import Card from '@/components/card';
import Input from '@/components/input';
import { useAuth } from '@/context/auth';
import { useRouter } from 'expo-router';
import { useState } from 'react';
import { KeyboardAvoidingView, Platform, Pressable, ScrollView, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

export default function LoginPage() {
    const { login } = useAuth();
    const router = useRouter();

    const [loading, setLoading] = useState<boolean>(false);
    const [email, setEmail] = useState("");
    const [senha, setSenha] = useState("");

    const onLogin = () => {
        setLoading(true);

        const formData = new FormData();
        formData.append("email", email);
        formData.append("senha", senha);

        login(formData)
            .then(() => router.replace("/(publico)/(content)"))
            .catch((e) => {
                console.warn("Erro no login:", e)
            })
            .finally(() => setLoading(false))
    }

    return (
        <SafeAreaView style={{ flex: 1 }}>
            <KeyboardAvoidingView
                style={{ flex: 1 }}
                behavior={Platform.OS == "ios" ? "padding" : "height"}
            >
                <View style={{
                    flex: 1,
                    padding: 16,
                    justifyContent: "center",
                    alignContent: "center"
                }}>
                    <Card style={{ gap: 8 }}>
                        <Input
                            value={email}
                            onChangeText={(e) => setEmail(e.toLocaleLowerCase())}
                            title='E-mail'
                            keyboardType='email-address'
                        />
                        <Input
                            value={senha}
                            onChangeText={setSenha}
                            title='Senha'
                            secureTextEntry
                        />
                        <Pressable
                            onPress={onLogin}
                            style={{
                                padding: 16, borderWidth: 2,
                                borderRadius: 10,
                                backgroundColor: "#012E40"
                            }}>
                            <Text style={{ textAlign: "center", color: "#fff" }}>Entrar</Text>
                        </Pressable>
                    </Card>
                </View>
            </KeyboardAvoidingView>
        </SafeAreaView>
    )
}