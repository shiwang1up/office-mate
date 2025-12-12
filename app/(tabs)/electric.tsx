import { StyleSheet, Text, View } from 'react-native';

export default function ElectricScreen() {
    return (
        <View style={styles.container}>
            <Text>Electric Screen</Text>
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
    },
});
