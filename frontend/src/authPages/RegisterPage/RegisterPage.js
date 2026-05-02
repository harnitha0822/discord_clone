import React, { useState, useEffect } from "react";
import AuthBox from "../../shared/components/AuthBox";
import RegisterPageInputs from "./RegisterPageInputs";
import RegisterPageFooter from "./RegisterPageFooter";
import { validateRegisterForm } from "../../shared/utils/validators";
import { connect } from "react-redux";
import { getActions } from "../../store/actions/authActions";
import { useHistory } from "react-router-dom";

const RegisterPage = ({ register }) => {
  const history = useHistory();
  const [mail, setMail] = useState("");
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [isFormValid, setIsFormValid] = useState(false);

  const handleRegister = () => {
    register({ mail, password, username }, history);
  };

  useEffect(() => {
    setIsFormValid(validateRegisterForm({ mail, username, password }));
  }, [mail, username, password]);

  return (
    <AuthBox>
      <div style={{ marginBottom: 8 }}>
        <h2 style={{ color: "white", fontSize: 24, fontWeight: 700, textAlign: "center", marginBottom: 6 }}>
          Create an account
        </h2>
      </div>
      <RegisterPageInputs
        mail={mail} setMail={setMail}
        username={username} setUsername={setUsername}
        password={password} setPassword={setPassword}
      />
      <RegisterPageFooter handleRegister={handleRegister} isFormValid={isFormValid} />
    </AuthBox>
  );
};

const mapActionsToProps = dispatch => ({ ...getActions(dispatch) });
export default connect(null, mapActionsToProps)(RegisterPage);
