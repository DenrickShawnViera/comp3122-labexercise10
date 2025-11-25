export const login = (email, password) => {
  return (dispatch) => {
    // simulate API login and JWT response
    const fakeToken = "fake-jwt-token-123456";

    dispatch({
      type: "LOGIN_SUCCESS",
      payload: { token: fakeToken, user: email }
    });

    localStorage.setItem("token", fakeToken);
    localStorage.setItem("user", email);
  };
};

export const logout = () => ({
  type: "LOGOUT"
});
