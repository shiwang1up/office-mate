import React from 'react';
import { Dimensions, Image, StyleSheet, View } from 'react-native';

const { width } = Dimensions.get('window');
// Using the uploaded image for banner
const bannerSource = require('../../assets/images/dashboard-banner.png');

export function PromoBanner() {
    return (
        <View style={styles.container}>
            <Image
                source={bannerSource}
                style={styles.image}
                resizeMode="cover"
            />
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        marginTop: 10,
        marginHorizontal: 16,
        borderRadius: 16,
        overflow: 'hidden',
        marginBottom: 80, // Space for bottom tab bar
    },
    image: {
        width: '100%',
        height: 180,
        borderRadius: 16,
    }
});
