import { Ionicons } from '@expo/vector-icons';
import React from 'react';
import { StyleSheet, Text, TouchableOpacity, View } from 'react-native';

export function SearchDestination() {
    return (
        <View style={styles.container}>
            <TouchableOpacity activeOpacity={0.8} style={styles.searchBar}>
                <View style={styles.iconWrapper}>
                    <Ionicons name="search" size={20} color="#4CAF50" />
                </View>
                <Text style={styles.placeholder}>Search Destination</Text>
            </TouchableOpacity>
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        paddingHorizontal: 16,
        marginBottom: 16,
    },
    searchBar: {
        flexDirection: 'row',
        alignItems: 'center',
        backgroundColor: '#f5f5f5',
        borderRadius: 12,
        paddingVertical: 14,
        paddingHorizontal: 16,
    },
    iconWrapper: {
        marginRight: 12,
    },
    placeholder: {
        fontSize: 18,
        fontWeight: '600',
        color: '#333',
    }
});
