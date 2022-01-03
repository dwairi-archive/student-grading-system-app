import { LOAD_COURSES, LOAD_USER } from "../ACTIONS";

const initialState = {
    info: null,
    courses: []
};

const UserReducer = (state = initialState, action) => {

    switch (action.type) {
        case LOAD_USER:
            return {
                ...state,
                info: { ...action.payload }
            }
        case LOAD_COURSES:
            return {
                ...state,
                courses: [ ...action.payload ]
            }
        default: return state
    }
}

export default UserReducer;
