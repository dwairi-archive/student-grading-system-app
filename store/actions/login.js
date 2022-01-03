import { APPLICATION_JSON, HOST_IP } from "../../constant/constant";
import { LOGIN_USER } from "../ACTIONS";

export const login = (studentNumber, password) => {
    return async dispatch => {
        const response = await fetch(`http://172.32.181.105:8080/login`, {
            method: 'POST',
            headers: {
                'Content-Type': APPLICATION_JSON
            },
            body: JSON.stringify({ number: studentNumber, password: password })
        });

        const responseData = await response.json();

        if (!response.ok) {
            const errMsg = responseData['message'];
            throw new Error(errMsg);
        }

        const { username, accessToken, refreshToken, accessTokenExpiresAt } = responseData;
        
        dispatch({
            type: LOGIN_USER,
            payload: {
                username: username,
                accessToken: accessToken,
                refreshToken: refreshToken,
                accessTokenExpiresAt: accessTokenExpiresAt
            }
        });
    };
};