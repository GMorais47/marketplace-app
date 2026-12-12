import { useState } from 'react';
import {
    StyleSheet,
    Text,
    TextInput,
    TextInputProps,
    View,
} from 'react-native';

interface Props extends TextInputProps {
    title?: string;
    error?: string;
}

export default function Input({
    title,
    error,
    style,
    onFocus,
    onBlur,
    ...props
}: Props) {
    const [isFocused, setIsFocused] = useState(false);

    return (
        <View style={styles.container}>
            {title && (
                <Text
                    style={[
                        styles.label,
                        isFocused && styles.labelFocused,
                        error && styles.labelError,
                    ]}
                >
                    {title}
                </Text>
            )}

            <TextInput
                {...props}
                placeholderTextColor="#9ca3af"
                onFocus={(e) => {
                    setIsFocused(true);
                    onFocus?.(e);
                }}
                onBlur={(e) => {
                    setIsFocused(false);
                    onBlur?.(e);
                }}
                style={[
                    styles.input,
                    isFocused && styles.inputFocused,
                    error && styles.inputError,
                    style,
                ]}
            />

            {error && <Text style={styles.errorText}>{error}</Text>}
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        gap: 6,
    },
    label: {
        fontSize: 14,
        fontWeight: '600',
        color: '#374151',
    },
    labelFocused: {
        color: '#012E40',
    },
    labelError: {
        color: '#dc2626',
    },
    input: {
        height: 48,
        borderWidth: 1,
        borderColor: '#d1d5db',
        borderRadius: 10,
        paddingHorizontal: 14,
        fontSize: 16,
        color: '#012E40',
        backgroundColor: '#f9fafb',
    },
    inputFocused: {
        borderWidth: 1.5,
        borderColor: '#012E40',
        backgroundColor: '#ffffff',
    },
    inputError: {
        borderWidth: 1.5,
        borderColor: '#dc2626',
        backgroundColor: '#fef2f2',
    },
    errorText: {
        fontSize: 12,
        color: '#dc2626',
        marginTop: 2,
    },
});