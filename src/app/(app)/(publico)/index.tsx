import Card from "@/components/card";
import { useCarrinho } from "@/context/carrinho";
import { useData } from "@/context/data";
import { api } from "@/service/api";
import { useRouter } from "expo-router";
import { useEffect, useMemo, useState } from "react";
import { FlatList, Image, ScrollView, Text, TouchableOpacity, useWindowDimensions, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import Toast from "react-native-toast-message";

interface PropsSecao {
    titulo: string,
    data: Array<Produto>
}

function Secao({ titulo, data }: PropsSecao) {
    const { width: wdScreen } = useWindowDimensions();
    const { add } = useCarrinho();
    const router = useRouter();

    const wdCard = useMemo(() => {
        const gaps = (data.length - 1) * 8;

        return (wdScreen - gaps - 20) / 2.6
    }, [wdScreen])

    // const hgCard = useMemo(() => (wdCard * 1.8) + 8, [wdCard])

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
                        add(item, 1)
                        Toast.show({
                            type: "success",
                            text1: "Adicionado!",
                            text2: `${item.nome} adicionado no carrinho com sucesso!`
                        })
                    }

                    return (
                        <Card style={{
                            width: wdCard,
                            padding: 0,
                            gap: 8
                        }}>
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
                                    fontSize: 13,
                                    lineHeight: 18,
                                    height: 18,
                                }}>
                                    {item.nome}
                                </Text>
                                <Text style={{
                                    fontStyle: "italic",
                                    fontWeight: "300",
                                    fontSize: 12,
                                    lineHeight: 16,
                                    height: 16
                                }}>
                                    {item.categoria.nome}
                                </Text>
                                <Text style={{
                                    fontStyle: "italic",
                                    fontWeight: "600",
                                    fontSize: 18,
                                    lineHeight: 22,
                                    height: 22,
                                    textAlign: "right",
                                    color: "green"
                                }}>
                                    {item.preco.toLocaleString("pt-br", { style: "currency", currency: "BRL" })}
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
    const { categorias } = useData();
    const [maisVendidos, setMaisVendidos] = useState<Produto[]>([]);

    const getMaisVendidos = async () => {
        try {
            const produtosAPI = await api.get<ProdutoAPI[]>("/produtos");

            const temp: Produto[] = [];

            for (const prd of produtosAPI.data!) {
                const categoria = categorias.find(({ id }) => id === prd.categoriaID)
                if (categoria) {
                    temp.push({
                        ...prd,
                        categoria
                    })
                }
            }

            setMaisVendidos(temp)
        } catch (error) {
            setMaisVendidos([])
        }
    }

    useEffect(() => {
        getMaisVendidos()
    }, [categorias])

    return (
        <SafeAreaView style={{ flex: 1 }}>
            <ScrollView style={{ flex: 1 }}>
                <Secao titulo="Mais Vendidos" data={maisVendidos} />
            </ScrollView>
        </SafeAreaView>
    )
}