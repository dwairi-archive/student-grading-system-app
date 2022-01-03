import { useNavigation, useTheme } from '@react-navigation/native';
import React from 'react';
import { StyleSheet, Text, TouchableOpacity } from 'react-native';


const CourseListItem = props => {

    const { colors } = useTheme();
    const styles = getStyles(colors);
    const { course } = props;
    const navigation = useNavigation();

    return (
        <TouchableOpacity style={styles.container} onPress={() => navigation.navigate({
            name: 'CourseScreen',
            params: {
                courseNumber: course.courseNumber,
                studentMark: course.grade
            }
        })}>
            <Text style={styles.courseNumber}>{course.courseNumber}</Text>
            <Text style={styles.courseName}>{course.courseName}</Text>
        </TouchableOpacity>
    );
};

const getStyles = colors => StyleSheet.create({
    container: {
        marginVertical: 5,
        paddingHorizontal: 12,
        paddingVertical: 15,
        borderRadius: 10,
        flexDirection: 'row',
        justifyContent: 'space-between',
        backgroundColor: colors.card,
        shadowOpacity: 0.2,
        shadowRadius: 2,
        shadowOffset: { width: 0, height: 1 },
        elevation: 6
    },
    courseNumber: {
        fontWeight: 'bold',
        fontSize: 16,
    },
    courseName: {
        fontSize: 16
    }
});

export default CourseListItem;