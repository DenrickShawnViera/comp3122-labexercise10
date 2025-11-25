const initialState = {
  token: localStorage.getItem("token") || null,
  user: localStorage.getItem("user") || null,
  error: null
};

const authReducer = (state = initialState, action) => {
  switch (action.type) {
    case "LOGIN_SUCCESS":
      return {
        ...state,
        token: action.payload.token,
        user: action.payload.user,
        error: null
      };

    case "LOGOUT":
      return {
        ...state,
        token: null,
        user: null
      };

    default:
      return state;
  }
};

export default authReducer;
