import { useTheme } from "@react-navigation/native";
import React from "react";
import { Dimensions, Image, StyleSheet, View } from 'react-native';

const ProfilePicture = props => {

    const { colors } = useTheme();
    const styles = getStyles(colors);

    return (
        <View style={styles.container}>
            <Image source={{ uri: props.source }} style={styles.img} resizeMode="contain" />
        </View>
    );
};

const getStyles = colors => StyleSheet.create({
    container: {
        height: Dimensions.get("window").height / 4,
        width: Dimensions.get("window").height / 4,
        alignSelf: 'center',
        borderRadius: Dimensions.get("window").height / 8,
        overflow: 'hidden',
        margin: 15,
        borderWidth: 4,
        borderColor: colors.primary,
        shadowOffset: { width: 0, height: 1 },
        shadowOpacity: 0.2,
        elevation: 6
    },
    img: {
        width: '100%',
        height: '100%'
    }
});


export default ProfilePicture;