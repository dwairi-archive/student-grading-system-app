import { useTheme } from '@react-navigation/native';
import React from 'react';
import { StyleSheet, TextInput, View, Text } from 'react-native';

const AppTextInput = props => {

    const { colors } = useTheme();
    const styles = getStyles(colors);

    return (
        <View style={styles.container}>
            <Text style={styles.label}>{props.label}</Text>
            <TextInput
                {...props}
                style={styles.input}
                
            />
        </View>

    );
}

const getStyles = colors => StyleSheet.create({
    container: {
        marginVertical: 10
    },
    input: {
        height: 45,
        backgroundColor: colors.card,
        fontSize: 16,
        width: '100%',
        borderWidth: 1,
        borderColor: colors.border,
        padding: 5,
        borderRadius: 10,
        shadowOpacity: 0.2,
        shadowRadius: 2,
        shadowOffset: { width: 0, height: 1 },
        elevation: 7,
    },
    label: {
        fontWeight: '600',
        fontSize: 18
    }
});

export default AppTextInput;