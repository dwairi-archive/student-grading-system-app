import { useTheme } from '@react-navigation/native';
import React from 'react';
import { StyleSheet, TouchableOpacity, Text } from 'react-native';



const AppButton = props => {

    const {colors} = useTheme();
    const styles = getStyles(colors);

    return (
        <TouchableOpacity style={styles.container} onPress={props.onPress}>
            <Text style={styles.text}>{props.title}</Text>
        </TouchableOpacity>
    );
};

const getStyles = colors => StyleSheet.create({
    container: {
        width: '100%',
        justifyContent: 'center',
        alignItems: 'center',
        height: 45,
        borderRadius: 10,
        backgroundColor: colors.primary
    },
    text: {
        color: colors.background,
        fontSize: 18
    }
});

export default AppButton;