import { useAuth } from '@/context/auth';
import { LinearGradient } from 'expo-linear-gradient';
import { useRouter } from 'expo-router';
import { Drawer, DrawerContentComponentProps, DrawerContentScrollView, DrawerItem, DrawerItemList } from 'expo-router/drawer';
import { Pressable, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

function Custom(props: DrawerContentComponentProps) {
    const { isLogado, logout } = useAuth();
    const router = useRouter();

    const onLogout = async () => await logout()

    const onPressHeader = async () => {
        if (!isLogado) router.replace("/(publico)/(auth)/login")
    }

    return (
        <SafeAreaView style={{ flex: 1 }}>
            <Pressable onPress={onPressHeader}>
                <LinearGradient
                    colors={["#012E40", "#011c27"]}
                    start={{ x: 0, y: 0.5 }}
                    end={{ x: 1, y: 0.5 }}
                    style={{
                        paddingHorizontal: 16,
                        paddingVertical: 20,
                        flexDirection: "row",
                        gap: 16,
                        alignItems: "center"
                    }}>
                    <View style={{ width: 40, height: 40, backgroundColor: "#fff" }}>

                    </View>
                    <View style={{ gap: 4 }}>
                        <Text style={{ color: "#fff", fontSize: 12, fontWeight: "300" }}>Seja Bem Vindo(a)!</Text>
                        <Text style={{ color: "#fff", fontSize: 16, fontWeight: "600" }}>Entre com sua conta</Text>
                    </View>
                </LinearGradient>
            </Pressable>
            <DrawerContentScrollView {...props}>
                <DrawerItemList {...props} />
                <DrawerItem label={"Sair"} onPress={onLogout} {...props}/>
            </DrawerContentScrollView>
        </SafeAreaView>
    )
}

export default function ContentLayout() {

    return (
        <Drawer
            drawerContent={Custom}
        >
            <Drawer.Screen name='index' options={{
                drawerLabel: "Início",
                title: "Início"
            }} />
        </Drawer>
    )
}