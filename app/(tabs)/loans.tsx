import { StyleSheet, Text, View } from 'react-native';

export default function LoansScreen() {
    return (
        <View style={styles.container}>
            <Text>Loans Screen</Text>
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
