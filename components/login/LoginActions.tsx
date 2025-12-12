import { useRouter } from 'expo-router';
import React from 'react';
import { StyleSheet, Text, TouchableOpacity, View } from 'react-native';

export function LoginActions() {
    const router = useRouter();
    return (
        <View style={styles.container}>
            <Text style={styles.title}>
                Explore new ways to {'\n'}travel with Ola
            </Text>

            <TouchableOpacity
                style={styles.button}
                activeOpacity={0.8}
                onPress={() => router.push('/enter-phone')}
            >
                <Text style={styles.buttonText}>Continue with Phone Number</Text>
            </TouchableOpacity>

            <Text style={styles.footerText}>
                By continuing, you agree that you have read and accept our <Text style={styles.link}>T&Cs</Text> and <Text style={styles.link}>Privacy Policy</Text>
            </Text>
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        paddingHorizontal: 20,
        paddingBottom: 20,
    },
    title: {
        fontSize: 28,
        fontWeight: 'bold',
        marginBottom: 24,
        color: '#1a1a1a',
        lineHeight: 34,
    },
    button: {
        backgroundColor: '#1a1a1a', // Black background
        paddingVertical: 16,
        borderRadius: 8,
        alignItems: 'center',
        marginBottom: 16,
    },
    buttonText: {
        color: '#ffffff',
        fontSize: 16,
        fontWeight: '600',
    },
    footerText: {
        fontSize: 12,
        color: '#666666',
        textAlign: 'left',
        lineHeight: 18,
    },
    link: {
        textDecorationLine: 'underline',
        fontWeight: '500',
    },
});
