import { useTheme } from '@react-navigation/native';
import React from 'react';
import { StyleSheet, Text, View } from 'react-native';
import ProfilePicture from './ProfilePicture';

const StudentInfo = props => {

    const { colors } = useTheme();
    const styles = getStyles(colors);

    const { info } = props;

    return (
        <View style={styles.container}>
            <ProfilePicture source={info?.pictureLink} />
            <Text style={styles.studentName}>{info?.firstname + " " + info?.lastname}</Text>

            <View style={styles.studentInfo}>
                <Text style={styles.label}>Number</Text>
                <Text style={styles.studentInfoText}>{info?.number}</Text>
            </View>
            <View style={styles.studentInfo}>
                <Text style={styles.label}>Email</Text>
                <Text style={styles.studentInfoText}>{info?.email}</Text>
            </View>
            <View style={styles.studentInfo}>
                <Text style={styles.label}>Major</Text>
                <Text style={styles.studentInfoText}>{info?.major}</Text>
            </View>
            <View style={styles.studentInfo}>
                <Text style={styles.label}>Level</Text>
                <Text style={styles.studentInfoText}>{info?.level}</Text>
            </View>
        </View>
    );
};

const getStyles = colors => StyleSheet.create({
    container: {
        paddingBottom: 20,
        backgroundColor: colors.card,
        borderBottomLeftRadius: 50,
        borderBottomRightRadius: 50,
        shadowOpacity: 0.2,
        shadowRadius: 3,
        shadowOffset: { width: 0, height: 1 },
        elevation: 6,
    },
    studentName: {
        textAlign: 'center',
        fontWeight: 'bold',
        fontSize: 24,
        marginBottom: 10
    },
    studentInfo: {
        width: '85%',
        alignSelf: 'center',
        flexDirection: 'row',
        justifyContent: 'space-between',
        paddingVertical: 2,
        borderBottomWidth: 1,
        borderColor: colors.border
    },
    studentInfoText: {
        textAlign: 'center',
        fontSize: 16
    },
    label: {
        fontSize: 18,
        fontWeight: 'bold'
    }
});

export default StudentInfo;