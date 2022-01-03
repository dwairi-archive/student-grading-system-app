
import { useTheme } from "@react-navigation/native";
import React, { useState } from "react";
import { StyleSheet, View, Text, ScrollView, Image, Dimensions, KeyboardAvoidingView, Platform } from 'react-native';
import { useDispatch } from "react-redux";
import AppTextInput from "../components/login-screen/AppTextInput";
import AppButton from "../components/shared/AppButton";
import { login } from "../store/actions/login";


const LoginScreen = ({ navigation, route }) => {

    const { colors } = useTheme();
    const styles = getStyles(colors);

    const dispatch = useDispatch();

    const [number, setNumber] = useState('');
    const [password, setPassword] = useState('');
    const [errorMsg, setErrorMsg] = useState(null);


    const loginHandler = () => {
        dispatch(login(number, password)).catch(e => setErrorMsg(e.message));
    };

    return (
        <KeyboardAvoidingView
            behavior={Platform.OS === "ios" ? "padding" : null}
            keyboardVerticalOffset={Platform.OS === "ios" ? 64 : 0}>
            <ScrollView keyboardShouldPersistTaps='handled' contentContainerStyle={{ flexGrow: 1 }} bounces={false}>
                <View style={styles.container}>
                    <View style={styles.inputContainer}>
                        <Image source={require('../assets/logo.png')} style={styles.logo} />
                        <View>
                            <Text style={styles.loginText}>Login</Text>
                            <Text style={styles.errormessage}>{errorMsg}</Text>
                        </View>
                        <View>
                            <AppTextInput
                                keyboardType='numeric'
                                label='Student Number'
                                value={number}
                                onChangeText={setNumber}
                            />
                            <AppTextInput
                                secureTextEntry
                                label='Password'
                                value={password}
                                onChangeText={setPassword}
                            />
                        </View>
                        <AppButton title='Login' onPress={loginHandler} />
                    </View>
                </View>
            </ScrollView>
        </KeyboardAvoidingView>
    );
}

const getStyles = colors => StyleSheet.create({
    container: {
        flex: 1,
        padding: 10,
        justifyContent: 'center',
    },
    headerText: {
        fontSize: 30,
        textAlign: 'center',
        color: colors.primary
    },
    loginText: {
        fontSize: 26,
        fontWeight: 'bold',
        color: colors.primary
    },
    inputContainer: {
        marginTop: Dimensions.get("window").height * 0.1,
        margin: 5,
        padding: 10,
        borderRadius: 10,
        backgroundColor: colors.background,
        shadowOpacity: 0.2,
        shadowRadius: 5,
        shadowOffset: { width: 1, height: 0 },
        elevation: 6
    },
    logo: {
        width: Dimensions.get("window").width / 3,
        height: Dimensions.get("window").width / 3,
        alignSelf: 'center'
    },
    errormessage: {
        color: colors.notification,
        fontSize: 16,
    }

});

export default LoginScreen;