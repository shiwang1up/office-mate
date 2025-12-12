import { Ionicons } from '@expo/vector-icons';
import React from 'react';
import { StyleSheet, Text, TouchableOpacity, View } from 'react-native';

const RECENT_LOCATIONS = [
    { id: '1', address: '4th Ave Gaur City 1 Sector 4 Ghaziabad Uttar Prad...' },
    { id: '2', address: 'Okhla nsic metro station, Outer Ring Road Bahapu...' },
    { id: '3', address: 'Terminal 1 IGI Airport, Indira Gandhi International ...' },
];

export function RecentLocations() {
    return (
        <View style={styles.container}>
            {RECENT_LOCATIONS.map((loc) => (
                <TouchableOpacity key={loc.id} style={styles.item}>
                    <View style={styles.iconContainer}>
                        <Ionicons name="time-outline" size={24} color="#666" />
                    </View>
                    <Text style={styles.addressText} numberOfLines={1}>
                        {loc.address}
                    </Text>
                    <Ionicons name="chevron-forward" size={16} color="#ccc" />
                </TouchableOpacity>
            ))}
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        paddingHorizontal: 16,
        marginBottom: 20,
    },
    item: {
        flexDirection: 'row',
        alignItems: 'center',
        paddingVertical: 14,
        borderBottomWidth: 1,
        borderBottomColor: '#f0f0f0',
    },
    iconContainer: {
        marginRight: 16,
    },
    addressText: {
        flex: 1,
        fontSize: 14,
        color: '#333',
        marginRight: 10,
    }
});
