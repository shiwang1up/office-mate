import React from 'react';
import { StyleSheet, Text, TextInput, View } from 'react-native';

export function PhoneInputForm() {
    return (
        <View style={styles.container}>
            <Text style={styles.title}>Enter Phone number for{'\n'}verification</Text>

            <Text style={styles.subtitle}>
                This number will be used for all ride-related communication. You shall receive an SMS with code for verification.
            </Text>

            <View style={styles.inputContainer}>
                <View style={styles.flagContainer}>
                    {/* Simple text placeholder for flag, can be replaced with an image or dedicated component */}
                    <Text style={styles.flag}>🇮🇳</Text>
                    <Text style={styles.code}>+91</Text>
                    <Text style={styles.dropdownIcon}>⌄</Text>
                </View>

                <TextInput
                    style={styles.input}
                    placeholder="Mobile Number"
                    placeholderTextColor="#999"
                    keyboardType="phone-pad"
                    autoFocus={true}
                />
            </View>
            <View style={styles.underline} />
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        marginTop: 20,
    },
    title: {
        fontSize: 24,
        fontWeight: 'bold',
        color: '#1a1a1a',
        marginBottom: 8,
    },
    subtitle: {
        fontSize: 14,
        color: '#666666',
        lineHeight: 20,
        marginBottom: 32,
    },
    inputContainer: {
        flexDirection: 'row',
        alignItems: 'center',
        marginBottom: 8,
    },
    flagContainer: {
        flexDirection: 'row',
        alignItems: 'center',
        marginRight: 12,
    },
    flag: {
        fontSize: 20,
        marginRight: 8,
    },
    code: {
        fontSize: 18,
        color: '#1a1a1a',
        marginRight: 4,
    },
    dropdownIcon: {
        fontSize: 18,
        color: '#666',
        marginBottom: 2 // visual adjustment
    },
    input: {
        flex: 1,
        fontSize: 18,
        color: '#1a1a1a',
        paddingVertical: 4,
    },
    underline: {
        height: 2,
        backgroundColor: '#4a90e2', // Blue underline as seen in reference
        width: '100%',
    }
});
