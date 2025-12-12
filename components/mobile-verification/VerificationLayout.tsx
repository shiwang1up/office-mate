import React from 'react';
import { StyleSheet, View, ViewStyle } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

interface VerificationLayoutProps {
    children: React.ReactNode;
    style?: ViewStyle;
}

export function VerificationLayout({ children, style }: VerificationLayoutProps) {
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
        backgroundColor: '#ffffff', // White background
    },
    content: {
        flex: 1,
        paddingHorizontal: 20,
        justifyContent: 'space-between',
        paddingBottom: 20,
    },
});
