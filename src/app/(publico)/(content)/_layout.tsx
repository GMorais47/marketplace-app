import { Drawer } from 'expo-router/drawer';

export default function ContentLayout() {

    return (
        <Drawer>
            <Drawer.Screen name='index' options={{
                drawerLabel: "Início",
                title: "Início"
            }} />
        </Drawer>
    )
}