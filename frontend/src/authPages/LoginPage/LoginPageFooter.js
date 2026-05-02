import React from "react";
import CustomPrimaryButton from "../../shared/components/CustomPrimaryButton";
import RedirectInfo from "../../shared/components/RedirectInfo";
import { useHistory } from "react-router-dom";

const LoginPageFooter = ({ handleLogin, isFormValid }) => {
  const history = useHistory();
  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 8, marginTop: 8 }}>
      <CustomPrimaryButton
        label="Log In"
        disabled={!isFormValid}
        onClick={handleLogin}
        additionalStyles={{ height: 44, fontSize: 16 }}
      />
      <RedirectInfo
        text="Need an account?"
        redirectText="Register"
        redirectHandler={() => history.push("/register")}
      />
    </div>
  );
};

export default LoginPageFooter;
