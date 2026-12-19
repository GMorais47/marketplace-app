import Card from '@/components/card';
import Input from '@/components/input';
import { useAuth } from '@/context/auth';
import { useRouter } from 'expo-router';
import { Fragment, useEffect, useMemo, useState } from 'react';
import { Alert, KeyboardAvoidingView, Platform, Pressable, ScrollView, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

enum Etapa {
    Etapa_01,
    Etapa_02,
    Etapa_03,
}

function Etapa01({
    nome, setNome,
    documento, setDocumento,
    dataNascimento, setDataNascimento,
    telefone, setTelefone
}: {
    nome: string,
    setNome: (e: string) => void;
    documento: string,
    setDocumento: (e: string) => void;
    dataNascimento: string,
    setDataNascimento: (e: string) => void,
    telefone: string,
    setTelefone: (e: string) => void;
}) {
    return (
        <Fragment>
            <Input
                value={nome}
                onChangeText={(e) => setNome(e)}
                title='Nome Completo'
                placeholder='Ex: Gustavo Morais'
            />
            <View style={{ flexDirection: "row", gap: 8 }}>
                <View style={{ flex: 1 }}>
                    <Input
                        value={
                            documento
                                .slice(0, 11)
                                .replace(/(\d{3})(\d)/, "$1.$2")
                                .replace(/(\d{3})(\d)/, "$1.$2")
                                .replace(/(\d{3})(\d{1,2})/, "$1-$2")
                        }
                        onChangeText={(e) => setDocumento(e.replace(/\D/g, ""))}
                        title='Documento'
                        keyboardType='numeric'
                        placeholder='Ex: 000.000.000-00'
                    />
                </View>
                <View style={{ flex: 1 }}>
                    <Input
                        value={
                            dataNascimento
                                .slice(0, 8)
                                .replace(/(\d{2})(\d)/, "$1/$2")
                                .replace(/(\d{2})(\d)/, "$1/$2")
                        }
                        onChangeText={(e) => setDataNascimento(e.replace(/\D/g, ""))}
                        title='Data de Nascimento'
                        keyboardType='numeric'
                        placeholder='Ex: 000.000.000-00'
                    />
                </View>
            </View>
            <Input
                value={
                    telefone
                        .slice(0, 11)
                        .replace(/(\d{2})(\d)/, "($1) $2")
                        .replace(/(\d{5})(\d)/, "$1-$2")
                }
                onChangeText={(e) => setTelefone(e.replace(/\D/g, ""))}
                title='Telefone'
                keyboardType='phone-pad'
                placeholder='Ex: (00) 00000-0000'

            />
        </Fragment>
    )
}

function Etapa02({
    cep,
    setCep,
    rua,
    setRua,
    numero,
    setNumero,
    bairro,
    setBairro,
    complemento,
    setComplemento,
    cidade,
    setCidade,
    estado,
    setEstado,
}: {
    cep: string;
    setCep: (value: string) => void;
    rua: string;
    setRua: (value: string) => void;
    numero: string;
    setNumero: (value: string) => void;
    bairro: string;
    setBairro: (value: string) => void;
    complemento: string;
    setComplemento: (value: string) => void;
    cidade: string;
    setCidade: (value: string) => void;
    estado: string;
    setEstado: (value: string) => void;
}) {

    const getCEP = useMemo(async () => {
        if (cep.length === 8) {
            const response = await fetch(`https://viacep.com.br/ws/${cep}/json/`)

            if (!response.ok) return;

            const data = await response.json()

            setRua(data["logradouro"])
            setBairro(data["bairro"])
            setComplemento(data["complemento"])
            setCidade(data["localidade"])
            setEstado(data["uf"].toUpperCase())
        }
    }, [cep]);

    useEffect(() => { getCEP }, [cep])
    return (
        <Fragment>
            <Input
                value={
                    cep
                        .replace(/(\d{5})(\d)/, "$1-$2")
                }
                onChangeText={(e) => setCep(e.replace(/\D/g, ""))}
                title='CEP'
                keyboardType='number-pad'
                placeholder='Ex: 00000-000'
            />
            <View style={{ flexDirection: "row", gap: 8 }}>
                <View style={{ flex: 2 }}>
                    <Input
                        value={rua}
                        onChangeText={(e) => setRua(e)}
                        title='Rua'
                        placeholder='Ex: Rua A'
                    />
                </View>
                <View style={{ flex: 1 }}>
                    <Input
                        value={numero}
                        onChangeText={(e) => setNumero(e)}
                        title='Número'
                        placeholder='Ex: 234'
                        keyboardType='ascii-capable'
                    />
                </View>
            </View>
            <View style={{ flexDirection: "row", gap: 8 }}>
                <View style={{ flex: 1 }}>
                    <Input
                        value={bairro}
                        onChangeText={(e) => setBairro(e)}
                        title='Bairro'
                        placeholder='Ex: Bairro Central'
                    />
                </View>
                <View style={{ flex: 1 }}>
                    <Input
                        value={complemento}
                        onChangeText={(e) => setComplemento(e)}
                        title='Complemento'
                        placeholder='Ex: Esq. c/ Rua B'
                    />
                </View>
            </View>
            <View style={{ flexDirection: "row", gap: 8 }}>
                <View style={{ flex: 3 }}>
                    <Input
                        value={cidade}
                        onChangeText={(e) => setCidade(e)}
                        title='Cidade'
                        placeholder='Ex: Goianésia'
                    />
                </View>
                <View style={{ flex: 1 }}>
                    <Input
                        value={estado}
                        onChangeText={(e) => setEstado(e.toUpperCase())}
                        maxLength={2}
                        title='Estado'
                        placeholder='Ex: GO'
                    />
                </View>
            </View>

        </Fragment>
    )
}

function Etapa03({
    email,
    setEmail,
    senha,
    setSenha,
    confSenha,
    setConfSenha,
}: {
    email: string;
    setEmail: (value: string) => void;
    senha: string;
    setSenha: (value: string) => void;
    confSenha: string;
    setConfSenha: (value: string) => void;
}) {
    return (
        <Fragment>
            <Input
                value={email}
                onChangeText={(e) => setEmail(e.toLocaleLowerCase())}
                title='E-mail'
                keyboardType='email-address'
                placeholder='Ex: marketplace@teste.com'
            />
            <Input
                value={senha}
                onChangeText={setSenha}
                title='Senha'
                placeholder='Ex: ••••••••••••'
                secureTextEntry
            />
            <Input
                value={confSenha}
                onChangeText={setConfSenha}
                title='Confirmar Senha'
                placeholder='Ex: ••••••••••••'
                secureTextEntry
            />
        </Fragment>
    )
}

export default function RegisterPage() {
    const { registro } = useAuth();
    const router = useRouter();

    const [etapa, setEtapa] = useState<Etapa>(Etapa.Etapa_01)
    const [loading, setLoading] = useState<boolean>(false);

    const [nome, setNome] = useState("Gustavo Morais Sousa");
    const [documento, setDocumento] = useState("00000000000");
    const [dataNascimento, setDataNascimento] = useState("01012026");
    const [telefone, setTelefone] = useState("00000000000");

    const [cep, setCep] = useState("76382012");
    const [rua, setRua] = useState("");
    const [numero, setNumero] = useState("");
    const [bairro, setBairro] = useState("");
    const [complemento, setComplemento] = useState("");
    const [cidade, setCidade] = useState("");
    const [estado, setEstado] = useState("");

    const [email, setEmail] = useState("gustavo@teste.com");
    const [senha, setSenha] = useState("teste@teste!0123");
    const [confSenha, setConfSenha] = useState("teste@teste!0123");

    const render = () => {
        switch (etapa) {
            case Etapa.Etapa_01:
                return (
                    <Etapa01
                        nome={nome}
                        setNome={setNome}
                        documento={documento}
                        setDocumento={setDocumento}
                        dataNascimento={dataNascimento}
                        setDataNascimento={setDataNascimento}
                        telefone={telefone}
                        setTelefone={setTelefone}
                    />
                )
            case Etapa.Etapa_02:
                return (
                    <Etapa02
                        cep={cep}
                        setCep={setCep}
                        rua={rua}
                        setRua={setRua}
                        numero={numero}
                        setNumero={setNumero}
                        bairro={bairro}
                        setBairro={setBairro}
                        complemento={complemento}
                        setComplemento={setComplemento}
                        cidade={cidade}
                        setCidade={setCidade}
                        estado={estado}
                        setEstado={setEstado}
                    />
                )
            case Etapa.Etapa_03:
                return (
                    <Etapa03
                        email={email}
                        setEmail={setEmail}
                        senha={senha}
                        setSenha={setSenha}
                        confSenha={confSenha}
                        setConfSenha={setConfSenha}
                    />
                )
            default:
                return null;
        }
    }

    const onPress = async () => {
        setLoading(true);
        switch (etapa) {
            case Etapa.Etapa_01:

                if (nome.length < 3 || nome.length > 150) {
                    Alert.alert("Atenção!", "O nome deve possuir entre 3 e 150 caracteres!")
                    return;
                }

                if (documento.length !== 11) {
                    Alert.alert("Atenção!", "O documento deve possuir 11 caracteres!")
                    return;
                }

                if (telefone.length !== 11) {
                    Alert.alert("Atenção!", "O telefone deve possuir 11 caracteres!")
                    return;
                }

                setEtapa(Etapa.Etapa_02)
                break;
            case Etapa.Etapa_02:
                if (cep.length !== 8) {
                    Alert.alert("Atenção!", "O CEP deve possuir 8 caracteres!")
                    return;
                }

                if (rua.length < 3) {
                    Alert.alert("Atenção!", "A rua deve possuir no mínimo 3 caracteres!")
                    return;
                }

                if (numero.length < 3) {
                    Alert.alert("Atenção!", "O número deve possuir no mínimo 3 caracteres!")
                    return;
                }

                if (bairro.length < 3) {
                    Alert.alert("Atenção!", "O bairro deve possuir no mínimo 3 caracteres!")
                    return;
                }

                if (cidade.length < 3) {
                    Alert.alert("Atenção!", "O cidade deve possuir no mínimo 3 caracteres!")
                    return;
                }

                if (estado.length !== 2) {
                    Alert.alert("Atenção!", "O estado deve possuir 2 caracteres!")
                    return;
                }

                setEtapa(Etapa.Etapa_03)
                break;
            case Etapa.Etapa_03:

                if (email.length < 3) {
                    Alert.alert("Atenção!", "O estado deve possuir no mínimo 3 caracteres!")
                    return;
                }

                if (senha.length < 8) {
                    Alert.alert("Atenção!", "O senha deve possuir no mínimo 8 caracteres!")
                    return;
                }

                if (senha !== confSenha) {
                    Alert.alert("Atenção!", "As senhas não correspondem!")
                    return;
                }

                const formData = new FormData();

                formData.append("nome", nome);
                formData.append("email", email);
                formData.append("senha", senha);
                formData.append("documento", documento);
                formData.append("dataNascimento", dataNascimento);
                formData.append("telefone", telefone);
                formData.append("endereco", JSON.stringify({
                    cep,
                    rua,
                    numero,
                    bairro,
                    complemento,
                    cidade,
                    estado
                }));

                await registro(formData)
                    .finally(() => setLoading(false))

                break;
        }
    }

    const onVoltar = () => {
        switch (etapa) {
            case Etapa.Etapa_02:
                setEtapa(Etapa.Etapa_01)
                break;
            case Etapa.Etapa_03:
                setEtapa(Etapa.Etapa_02)
                break;
        }

    }

    const onLogin = () => router.replace("/(publico)/(auth)/login")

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
                        {render()}
                        <Pressable
                            onPress={onPress}
                            style={{
                                padding: 16, borderWidth: 2,
                                borderRadius: 10,
                                backgroundColor: "#012E40"
                            }}>
                            <Text style={{ textAlign: "center", color: "#fff" }}>{etapa !== Etapa.Etapa_03 ? "Avançar" : "Cadastrar"}</Text>
                        </Pressable>
                        {etapa !== Etapa.Etapa_01 && (<Pressable
                            onPress={onVoltar}
                            style={{
                                padding: 16,
                                borderRadius: 10,
                            }}>
                            <Text style={{ textAlign: "center", color: "#012E40" }}>Voltar</Text>
                        </Pressable>)}
                        <Pressable onPress={onLogin}>
                            <Text style={{
                                textAlign: "center",
                                marginTop: 8
                            }}>Já possui conta? <Text style={{
                                color: "#012E40",
                                fontWeight: "600"
                            }}>Entrar!</Text></Text>
                        </Pressable>
                    </Card>
                </View>
            </KeyboardAvoidingView>
        </SafeAreaView>
    )
}