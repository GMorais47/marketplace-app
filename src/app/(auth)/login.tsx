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
    const [email, setEmail] = useState("gustavo@teste.com");
    const [senha, setSenha] = useState("teste@teste!0123");

    const onLogin = () => {
        setLoading(true);

        const formData = new FormData();
        formData.append("email", email);
        formData.append("senha", senha);

        login(formData).finally(() => setLoading(false))
    }

    const onRegister = () => router.replace("/(publico)/(auth)/register")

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
                        <Pressable onPress={onRegister}>
                            <Text style={{
                                textAlign: "center",
                                marginTop: 8
                            }}>Ainda não possui conta? <Text style={{
                                color: "#012E40",
                                fontWeight: "600"
                            }}>Criar conta!</Text></Text>
                        </Pressable>
                    </Card>
                </View>
            </KeyboardAvoidingView>
        </SafeAreaView>
    )
}