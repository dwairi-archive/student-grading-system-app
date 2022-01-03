import { LOGIN_USER, LOGOUT_USER } from "../ACTIONS";

const initialState = {
    username: '',
    accessToken: null,
    refreshToken: null,
    accessTokenExpiresAt: null,
    isLoggedIn: false,
    isLoading: true
};

const AuthReducer = (state = initialState, action) => {
    switch (action.type) {
        case LOGIN_USER:
            return {
                ...action.payload,
                isLoggedIn: true,
                isLoading: false
            };
        case LOGOUT_USER:
            return initialState;
        default: return state;
    }
}

export default AuthReducer;