import React from "react";
import InputWithLabel from "../../shared/components/InputWithLabel";

const LoginPageInputs = ({ mail, setMail, password, setPassword }) => (
  <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
    <InputWithLabel value={mail} setValue={setMail} label="Email" type="text" placeholder="Enter your email" />
    <InputWithLabel value={password} setValue={setPassword} label="Password" type="password" placeholder="Enter your password" />
  </div>
);

export default LoginPageInputs;
