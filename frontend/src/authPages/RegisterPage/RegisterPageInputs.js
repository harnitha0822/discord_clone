import React from "react";
import InputWithLabel from "../../shared/components/InputWithLabel";

const RegisterPageInputs = ({ mail, setMail, username, setUsername, password, setPassword }) => (
  <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
    <InputWithLabel value={mail} setValue={setMail} label="Email" type="text" placeholder="Enter your email" />
    <InputWithLabel value={username} setValue={setUsername} label="Username" type="text" placeholder="Choose a username" />
    <InputWithLabel value={password} setValue={setPassword} label="Password" type="password" placeholder="Create a password" />
  </div>
);

export default RegisterPageInputs;
