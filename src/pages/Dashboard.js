import React from "react";
import { useSelector, useDispatch } from "react-redux";
import { logout } from "../redux/authActions";

export default function Dashboard() {
  const user = useSelector((state) => state.user);
  const dispatch = useDispatch();

  return (
    <div style={{ padding: 20 }}>
      <h2>Dashboard</h2>
      <p>Welcome, {user}!</p>
      <button onClick={() => dispatch(logout())}>Logout</button>
    </div>
  );
}
