import React from 'react';
import { StyleSheet, Text, View } from 'react-native';

interface OtpFormProps {
    phoneNumber?: string;
}

export function OtpForm({ phoneNumber = '+917068086825' }: OtpFormProps) {
    return (
        <View style={styles.container}>
            <Text style={styles.title}>
                Please wait.{'\n'}We will auto verify the OTP sent to{'\n'}{phoneNumber}
            </Text>

            <View style={styles.inputContainer}>
                {/* Visual representation of OTP inputs - 4 dots/lines */}
                <View style={styles.dotContainer}>
                    <View style={[styles.dot, styles.activeDot]} />
                    <View style={styles.dot} />
                    <View style={styles.dot} />
                    <View style={styles.dot} />
                    <View style={styles.cursor} />
                </View>
                <View style={styles.underline} />
            </View>

            <Text style={styles.timerText}>
                Auto verifying your OTP in{'\n'}(00:13)
            </Text>
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        marginTop: 20,
    },
    title: {
        fontSize: 22, // Slightly smaller than phone entry title
        fontWeight: 'bold',
        color: '#1a1a1a',
        marginBottom: 40,
        lineHeight: 30,
    },
    inputContainer: {
        marginBottom: 16,
        width: 200, // Constrain width of the underline
    },
    dotContainer: {
        flexDirection: 'row',
        alignItems: 'center',
        marginBottom: 10,
        gap: 30, // Space between dots
    },
    dot: {
        width: 12,
        height: 12,
        borderRadius: 6,
        backgroundColor: '#e0e0e0', // Inactive dot color
    },
    activeDot: {
        // styles for active dot if needed, currently using cursor to denote activity
    },
    cursor: {
        position: 'absolute',
        left: 0, // Position at the first dot
        width: 2,
        height: 24,
        backgroundColor: '#4a90e2',
    },
    underline: {
        height: 2,
        backgroundColor: '#4a90e2',
        width: '100%',
    },
    timerText: {
        fontSize: 14,
        color: '#666666',
        lineHeight: 20,
    },
});
