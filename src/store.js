import { createStore, applyMiddleware } from "redux";
import { thunk } from "redux-thunk";   // ✅ FIXED
import authReducer from "./redux/authReducer";

const store = createStore(authReducer, applyMiddleware(thunk));

store.subscribe(() => {
  console.log("Store updated:", store.getState());
});

export default store;
