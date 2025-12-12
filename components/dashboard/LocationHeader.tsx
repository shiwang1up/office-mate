import { Ionicons } from '@expo/vector-icons';
import React from 'react';
import { Image, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

export function LocationHeader() {
    return (
        <View style={styles.container}>
            {/* Background Map Placeholder */}
            <View style={styles.mapBackground}>
                {/* In a real app, MapView goes here. Using a light map-like color/pattern */}
                <Image
                    source={{ uri: 'https://maps.googleapis.com/maps/api/staticmap?center=28.5355,77.3910&zoom=14&size=600x300&scale=2&maptype=roadmap&style=feature:all|element:all|saturation:-100&key=YOUR_API_KEY_PLACEHOLDER' }}
                    style={styles.mapImage}
                />
            </View>

            <SafeAreaView edges={['top']} style={styles.safeArea}>
                <View style={styles.headerBar}>
                    <View style={styles.leftSection}>
                        <View style={styles.iconButton}>
                            <Ionicons name="menu" size={24} color="black" />
                        </View>
                        <View style={styles.locationContainer}>
                            <View style={styles.greenDot} />
                            <Text style={styles.locationText} numberOfLines={1}>
                                95, Okhla Phase II, Okhla Industrial E...
                            </Text>
                            <Ionicons name="heart-outline" size={20} color="#666" />
                        </View>
                    </View>
                </View>
            </SafeAreaView>

            {/* Floating markers simulation */}
            <View style={styles.markerContainer}>
                {/* Center marker simulation */}
                <View style={styles.pinPoint}>
                    <View style={styles.pinCircle} />
                    <View style={styles.pinStem} />
                </View>
            </View>
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        height: 300, // Occupy top section
        backgroundColor: '#f0f0f0',
        marginBottom: 10,
    },
    mapBackground: {
        ...StyleSheet.absoluteFillObject,
        backgroundColor: '#e6f4fe', // Light blue map-like color
        opacity: 0.8,
    },
    mapImage: {
        flex: 1,
        opacity: 0.5,
    },
    safeArea: {
        flex: 1,
    },
    headerBar: {
        flexDirection: 'row',
        alignItems: 'center',
        paddingHorizontal: 16,
        paddingVertical: 10,
    },
    leftSection: {
        flex: 1,
        flexDirection: 'row',
        alignItems: 'center',
        backgroundColor: 'white',
        borderRadius: 8,
        padding: 8,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.1,
        shadowRadius: 4,
        elevation: 3,
    },
    iconButton: {
        marginRight: 12,
    },
    locationContainer: {
        flex: 1,
        flexDirection: 'row',
        alignItems: 'center',
        gap: 8,
    },
    greenDot: {
        width: 8,
        height: 8,
        borderRadius: 4,
        backgroundColor: '#4CAF50',
    },
    locationText: {
        flex: 1,
        fontSize: 14,
        fontWeight: '500',
        color: '#1a1a1a',
    },
    markerContainer: {
        position: 'absolute',
        bottom: '40%',
        left: '50%',
        transform: [{ translateX: -10 }],
        alignItems: 'center',
    },
    pinPoint: {
        alignItems: 'center',
    },
    pinCircle: {
        width: 12,
        height: 12,
        borderRadius: 6,
        backgroundColor: 'black',
        borderWidth: 2,
        borderColor: '#d0ea2f',
    },
    pinStem: {
        width: 2,
        height: 12,
        backgroundColor: 'black',
    }
});
