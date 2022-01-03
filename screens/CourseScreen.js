import { useTheme } from '@react-navigation/native';
import React, { useEffect, useState } from 'react';
import { ActivityIndicator, StyleSheet, Text, View, ScrollView } from 'react-native';
import { useSelector } from 'react-redux';



const CourseScreen = ({ navigation, route }) => {
    console.log(route);
    const { courseNumber, studentMark } = route.params;
    const accessToken = useSelector(state => state.auth.accessToken);

    const { colors } = useTheme();

    const [courseSummary, setCourseSummary] = useState(null);
    const [isLoading, setIsLoading] = useState(true);

    const styles = getStyles(colors);

    const loadCourseSummary = async () => {
        try {
            const response = await fetch(`http://172.32.181.105:8080/courses/${courseNumber}/summary`, {
                method: 'GET',
                headers: {
                    'Authorization': `Bearer ${accessToken}`
                }
            });
            const responseData = await response.json();
            setCourseSummary(responseData);
        }
        catch (e) {
            console.log(e);
        }
        finally {
            setIsLoading(false);
        }
    }

    useEffect(() => {
        loadCourseSummary();
    }, []);

    if (isLoading) {
        return (
            <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center' }}>
                <ActivityIndicator size='large' color={colors.primary} />
            </View>
        );
    }
    return (
        <ScrollView style={styles.container}>
            <View style={styles.headerContainer}>
                <Text style={styles.header}>{courseSummary.courseNumber}-</Text>
                <Text style={styles.header}>{courseSummary.courseName}</Text>
                <View style={styles.studentMarkContainer}>
                    <Text style={styles.label}>Your Final Mark: </Text>
                    <Text style={styles.studentMark}>{parseFloat(studentMark).toFixed(1)} / 100</Text>
                </View>
            </View>



            <View style={styles.summaryContainer}>
                <Text style={styles.header}>Course Summary</Text>
                <View style={styles.row}>
                    <Text style={styles.summaryLabel}>Average: </Text>
                    <Text style={styles.summaryValue}>{parseFloat(courseSummary.average).toFixed(1)}</Text>
                </View>
                <View style={styles.row}>
                    <Text style={styles.summaryLabel}>Median: </Text>
                    <Text style={styles.summaryValue}>{parseFloat(courseSummary.median).toFixed(1)}</Text>
                </View>
                <View style={styles.row}>
                    <Text style={styles.summaryLabel}>Highes Mark:</Text>
                    <Text style={styles.summaryValue}>{parseFloat(courseSummary.highestMark).toFixed(1)}</Text>
                </View>
                <View style={styles.row}>
                    <Text style={styles.summaryLabel}>Lowest Mark:</Text>
                    <Text style={styles.summaryValue}>{parseFloat(courseSummary.lowestMark).toFixed(1)}</Text>
                </View>
            </View>
        </ScrollView>
    );
}

const getStyles = colors => StyleSheet.create({
    container: {
        padding: 10,
    },
    summaryContainer: {
        marginTop: 30,
        flexDirection: 'row',
        alignSelf: 'center',
        flexWrap: 'wrap',
        justifyContent: 'center',
        alignItems: 'center',
    },
    header: {
        fontWeight: 'bold',
        fontSize: 22,
        textAlign: 'center',
        color: colors.primary
    },
    row: {
        flexDirection: 'row',
        marginVertical: 7,
        alignItems: 'center',
        justifyContent: 'space-between',
        width: '80%',
    },
    label: {
        fontWeight: 'bold',
        fontSize: 20
    },
    summaryLabel: {
        fontWeight: 'bold',
        fontSize: 18
    },
    summaryValue: {
        fontSize: 18
    },
    studentMark: {
        color: colors.notification,
        fontWeight: 'bold',
        fontSize: 20,
    },
    studentMarkContainer: {
        flexDirection: 'row',
        alignSelf: 'center',
        flexWrap: 'wrap',
        margin: 10
    },
    headerContainer: {
        backgroundColor: colors.card,
        borderRadius: 10,
        padding: 5,
        shadowOpacity: 0.2,
        shadowOffset: { width: 0, height: 1 },
        shadowRadius: 3,
        elevation: 3,

    }
});

export default CourseScreen;