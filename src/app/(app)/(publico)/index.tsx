import Card from "@/components/card";
import { api } from "@/service/api";
import { useRouter } from "expo-router";
import { useCallback, useEffect, useMemo, useState } from "react";
import { FlatList, Image, ScrollView, Text, TouchableOpacity, useWindowDimensions, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import Toast from "react-native-toast-message";

interface Produto {
    id: string,
    foto: string | null,
    nome: string
}

interface PropsSecao {
    titulo: string,
    data: Array<Produto>
}

function Secao({ titulo, data }: PropsSecao) {
    const { width: wdScreen } = useWindowDimensions();
    const router = useRouter();

    const wdCard = useMemo(() => {
        const gaps = (data.length - 1) * 8;

        return (wdScreen - gaps - 20) / 2.6
    }, [wdScreen])

    const hgCard = useMemo(() => (wdCard * 1.8) + 8, [wdCard])

    return data.length < 1 ? null : (
        <View style={{
            gap: 8
        }}>
            <Text style={{
                fontWeight: "bold"
            }}>
                {titulo}
            </Text>
            <FlatList
                horizontal
                showsHorizontalScrollIndicator={false}
                data={data}
                contentContainerStyle={{ gap: 8 }}
                renderItem={({ item }) => {
                    const onNavegar = () => router.push({
                        pathname: "/(app)/(publico)/produto/[id]",
                        params: { id: item.id }
                    })

                    const onAddCarrinho = () => {
                        Toast.show({
                            type: "success",
                            text1: "Adicionado!",
                            text2: `${item.nome} adicionado no carrinho com sucesso!`
                        })
                    }

                    return (
                        <Card style={{ width: wdCard, height: hgCard, padding: 0, gap: 8 }}>
                            <TouchableOpacity
                                onPress={onNavegar}
                                style={{ padding: 10, flex: 1 }}
                            >
                                <Image
                                    source={{
                                        uri: item.foto || ""
                                    }}
                                    width={wdCard - 20}
                                    height={wdCard - 20}
                                />
                                <Text style={{
                                    fontWeight: "500",
                                    fontSize: 13
                                }}>
                                    {item.nome}
                                </Text>
                                <Text style={{
                                    fontStyle: "italic",
                                    fontWeight: "300",
                                    fontSize: 12
                                }}>
                                    Categoria
                                </Text>
                            </TouchableOpacity>
                            <TouchableOpacity
                                onPress={onAddCarrinho}
                                style={{
                                    backgroundColor: "#012E40",
                                    padding: 6
                                }}
                            >
                                <Text
                                    style={{
                                        color: "white",
                                        textAlign: "center",
                                        fontWeight: "600"
                                    }}
                                >
                                    Adicionar
                                </Text>
                            </TouchableOpacity>
                        </Card>
                    )
                }
                }
            />
        </View>
    )
}

export default function () {
    const [maisVendidos, setMaisVendidos] = useState<Produto[]>([]);

    const getMaisVendidos = useCallback(async () => {
        try {
            const response = await api.get<Produto[]>("/produtos");
            console.log(response.data)
            setMaisVendidos(response.data!)
        } catch (error) {
            setMaisVendidos([])
        }
    }, [])

    useEffect(() => {
        Promise.all([
            getMaisVendidos()
        ])
    }, [])

    return (
        <SafeAreaView style={{ flex: 1 }}>
            <ScrollView style={{ flex: 1 }}>
                <Secao titulo="Mais Vendidos" data={maisVendidos} />
            </ScrollView>
        </SafeAreaView>
    )
}