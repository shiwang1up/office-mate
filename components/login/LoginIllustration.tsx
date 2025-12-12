import React from 'react';
import { Dimensions, Image, StyleSheet, View } from 'react-native';

const { width } = Dimensions.get('window');

// Using the relative path that will be resolved by the bundler
// We need to require it, or use Image.source
const illustrationSource = require('../../assets/images/car.jpg');

export function LoginIllustration() {
    return (
        <View style={styles.container}>
            <Image
                source={illustrationSource}
                style={styles.image}
                resizeMode="contain"
            />
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
        marginTop: 20,
    },
    image: {
        width: width, // Full width
        height: width * 1.2, // Maintain aspect ratio roughly, adjust as needed
        maxHeight: '80%',
    },
});
