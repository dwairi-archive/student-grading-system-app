import { useTheme } from '@react-navigation/native';
import React, { useCallback, useEffect, useState } from 'react';
import { ActivityIndicator, ScrollView, View } from 'react-native';
import { useDispatch, useSelector } from 'react-redux';
import RegisteredCourses from '../components/home-screen/RegisteredCourses';
import StudentInfo from '../components/home-screen/StudentInfo';
import { loadCourses } from '../store/actions/loadCourses';
import { loadUser } from '../store/actions/loadUser';


const HomeScreen = ({ navigation, route }) => {

    const dispatch = useDispatch();
    const studentNumber = useSelector(state => state.auth.username);

    const studentInfo = useSelector(state => state.user.info);
    const studentCourses = useSelector(state => state.user.courses);

    const [isLoading, setIsLoading] = useState(true);

    const loadData = async () => {
        try {
            dispatch(loadUser(studentNumber));
            dispatch(loadCourses(studentNumber));
        }
        catch (e) {
            console.log(e);
        }
        finally {
            setIsLoading(false);
        }

    }

    useEffect(() => {
        loadData();
    }, [navigation]);

    if (isLoading) {
        return (
            <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center' }}>
                <ActivityIndicator size='large' color={useTheme().colors.primary} />
            </View>
        );
    }

    return (
        <ScrollView contentContainerStyle={{ flexGrow: 1 }}>
            <StudentInfo info={studentInfo} />
            <RegisteredCourses courses={studentCourses} />
        </ScrollView>
    );
}

export default HomeScreen;