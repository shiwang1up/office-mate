import React from 'react';
import { StyleSheet, View, ViewStyle } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

interface LoginLayoutProps {
    children: React.ReactNode;
    style?: ViewStyle;
}

export function LoginLayout({ children, style }: LoginLayoutProps) {
    return (
        <SafeAreaView style={[styles.container, style]}>
            <View style={styles.content}>
                {children}
            </View>
        </SafeAreaView>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#e3f6e5', // Light green background from reference
    },
    content: {
        flex: 1,
        justifyContent: 'space-between',
        paddingBottom: 20,
    },
});
