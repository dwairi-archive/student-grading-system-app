import { useTheme } from '@react-navigation/native';
import React from 'react';
import { StyleSheet, TouchableOpacity, Text } from 'react-native';
import { useDispatch } from 'react-redux';
import { LOGIN_USER, LOGOUT_USER } from '../../store/ACTIONS';

const LogoutButton = props => {

    const {colors} = useTheme();

    const styles = StyleSheet.create({
        text: {
            color: colors.notification,
            fontWeight: 'bold',
            fontSize: 16
        }
    });

    const dispatch = useDispatch();

    return (
        <TouchableOpacity onPress={() => dispatch({ type: LOGOUT_USER})}>
            <Text style={styles.text}>Logout</Text>
        </TouchableOpacity>
    );
}

export default LogoutButton;