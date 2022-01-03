import { useTheme } from '@react-navigation/native';
import React from 'react';
import { StyleSheet, View } from 'react-native';
import CourseListItem from './CourseListItem';


const renderCourseItem = course => <CourseListItem course={course} key={course.courseNumber} />


const RegisteredCourses = props => {

    const { colors } = useTheme();
    const styles = getStyles(colors);
    const { courses } = props;

    return (
        <View style={styles.container}>
            {courses.map(course => renderCourseItem(course))}
        </View>
    );
};


const getStyles = colors => StyleSheet.create({
    container: {
        padding: 10,
        marginTop: 20,
    },
    header: {
        fontSize: 22,
        textAlign: 'center'
    }
});


export default RegisteredCourses;