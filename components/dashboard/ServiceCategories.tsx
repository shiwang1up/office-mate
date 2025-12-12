import React from 'react';
import { ScrollView, StyleSheet, Text, View } from 'react-native';

const CATEGORIES = [
    { id: '1', title: 'Outstation', subtitle: 'Best drivers', icon: '🚗' }, // Replace with real images if available
    { id: '2', title: 'Rentals', subtitle: 'Multiple stops', icon: 'clock' },
    { id: '3', title: 'Bike', subtitle: 'For single riders', icon: '🏍️' },
];

export function ServiceCategories() {
    return (
        <View style={styles.container}>
            <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.scrollContent}>
                {CATEGORIES.map((cat) => (
                    <View key={cat.id} style={styles.card}>
                        <View>
                            <Text style={styles.cardTitle}>{cat.title}</Text>
                            <Text style={styles.cardSubtitle}>{cat.subtitle}</Text>
                        </View>
                        <View style={styles.iconContainer}>
                            {/* Placeholder for car/bike images */}
                            <Text style={{ fontSize: 24 }}>{cat.icon === 'clock' ? '⏱️' : cat.icon}</Text>
                        </View>
                    </View>
                ))}
            </ScrollView>
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        marginBottom: 20,
    },
    scrollContent: {
        paddingHorizontal: 16,
        gap: 12,
    },
    card: {
        width: 140,
        height: 80,
        backgroundColor: '#f5f5f5',
        borderRadius: 12,
        padding: 12,
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
    },
    cardTitle: {
        fontSize: 16,
        fontWeight: 'bold',
        color: '#1a1a1a',
    },
    cardSubtitle: {
        fontSize: 10,
        color: '#666',
        marginTop: 4,
    },
    iconContainer: {
        marginBottom: -20,
        marginRight: -5,
    }
});
