import { ReactNode } from "react";
import { View, ViewProps } from "react-native";

interface Props extends ViewProps { }

export default function Card({ children, ...props }: Props) {
    return (
        <View
            style={[
                {
                    backgroundColor: '#ffffff',
                    padding: 16,
                    borderRadius: 12,
                    borderWidth: 1,
                    borderColor: '#e5e7eb',
                    // Shadow no iOS
                    shadowColor: '#000000',
                    shadowOffset: { width: 0, height: 2 },
                    shadowOpacity: 0.08,
                    shadowRadius: 4,
                    // Shadow no Android
                    elevation: 3,
                    overflow: "hidden"
                },
                props.style,
            ]}>
            {children}
        </View>
    )
}