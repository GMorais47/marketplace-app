import Card from "@/components/card";
import { useCarrinho } from "@/context/carrinho";
import { formartarMoeda } from "@/utils/formartarMoeda";
import { useRouter } from "expo-router";
import { FlatList, Text, TouchableOpacity, useWindowDimensions, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

function Seletor({ onPress }: {
    onPress: () => void
}) {
    return (
        <TouchableOpacity
            onPress={onPress}
            style={{
                width: 25,
                height: 25,
                borderWidth: 1
            }}
        >
            <Text>O</Text>
        </TouchableOpacity>
    )
}

export default function () {
    const { width } = useWindowDimensions();
    const router = useRouter();
    const { produtos, add, rem, total } = useCarrinho();

    const onCheckout = () => {
        if(total <= 0){
            router.replace("/(app)/(publico)")
        }else {
            router.replace("/checkout/endereco")
        }
    };

    return (
        <SafeAreaView style={{ flex: 1 }}>
            <FlatList
                style={{ flex: 1 }}
                data={produtos}
                contentContainerStyle={{
                    padding: 10
                }}
                renderItem={({ item }) => {

                    const onAdd = () => add(item, 1)

                    const onRem = () => rem(item, 1)

                    return (
                        <Card>
                            <View style={{
                                flexDirection: "row",
                                gap: 8
                            }}>
                                <View
                                    style={{
                                        width: (width - 20) * 0.13,
                                        height: (width - 20) * 0.13,
                                        backgroundColor: "green"
                                    }}
                                />
                                <View style={{ flex: 1 }}>
                                    <Text>{item.nome}</Text>
                                    <Text>{item.categoria.nome}</Text>
                                </View>
                                <View style={{
                                    flex: 1,
                                    flexDirection: "row",
                                    gap: 8,
                                    alignItems: "center"
                                }}>
                                    <View style={{
                                        flexDirection: "row",
                                        gap: 8
                                    }}>
                                        <Seletor onPress={onRem} />
                                        <Text style={{
                                            textAlign: "center"
                                        }}>{item.quantidade}</Text>
                                        <Seletor onPress={onAdd} />
                                    </View>
                                    <Text>{formartarMoeda(item.preco * item.quantidade)}</Text>
                                </View>
                            </View>
                        </Card>
                    )
                }}
                ListFooterComponent={() => {
                    return (
                        <Card>
                            <Text>{total.toLocaleString("pt-br", { style: "currency", currency: "BRL" })}</Text>
                            <TouchableOpacity onPress={onCheckout}>
                                <Text>Continuar</Text>
                            </TouchableOpacity>
                        </Card>
                    )
                }}
            />
        </SafeAreaView>
    )
}