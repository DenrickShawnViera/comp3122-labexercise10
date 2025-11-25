import React, { useState } from "react";
import { useDispatch } from "react-redux";
import { login } from "../redux/authActions";
import { useNavigate } from "react-router-dom";

export default function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const handleLogin = () => {
    dispatch(login(email, password)); // DISPATCH HERE
    navigate("/dashboard");
  };

  return (
    <div style={{ padding: 20 }}>
      <h2>Login</h2>
      <input placeholder="Email" onChange={(e) => setEmail(e.target.value)} />
      <br /><br />
      <input placeholder="Password" type="password"
        onChange={(e) => setPassword(e.target.value)} 
      />
      <br /><br />
      <button onClick={handleLogin}>Login</button>
    </div>
  );
}
