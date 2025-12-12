import React from 'react';
import { StyleSheet, Text, View } from 'react-native';

export function LoginHeader() {
    return (
        <View style={styles.container}>
            {/* Visual placeholder for the logo - Using text/shapes to match OLA logo style roughly */}
            <View style={styles.logoContainer}>
                <View style={styles.circle}>
                    <View style={styles.innerCircle} />
                </View>
                <Text style={styles.logoText}>OLA</Text>
            </View>
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        paddingHorizontal: 20,
        paddingTop: 20,
    },
    logoContainer: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 8,
    },
    logoText: {
        fontSize: 24,
        fontWeight: 'bold',
        letterSpacing: 1,
    },
    circle: {
        width: 30,
        height: 30,
        borderRadius: 15,
        backgroundColor: 'black',
        justifyContent: 'center',
        alignItems: 'center',
        borderWidth: 2,
        borderColor: '#d0ea2f', // Lime green border
    },
    innerCircle: {
        width: 12,
        height: 12,
        borderRadius: 6,
        backgroundColor: '#d0ea2f',
    }

});
