import { LOAD_COURSES } from "../ACTIONS";

export const loadCourses = (studentNumber) => {
    return async (dispatch, getState) => {

        const accessToken = getState().auth.accessToken;
        const response = await fetch(`http://172.32.181.105:8080/students/${studentNumber}/courses`, {
            method: 'GET',
            headers: {
                'Authorization': `Bearer ${accessToken}`
            }
        });

        const responseData = await response.json();
        if (!response.ok) {
            const errMsg = responseData['message'];
            throw new Error(errMsg);
        }

        dispatch({
            type: LOAD_COURSES,
            payload: responseData
        });
    };
};