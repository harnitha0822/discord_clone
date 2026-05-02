import React from "react";
import CustomPrimaryButton from "../../shared/components/CustomPrimaryButton";
import RedirectInfo from "../../shared/components/RedirectInfo";
import { useHistory } from "react-router-dom";

const RegisterPageFooter = ({ handleRegister, isFormValid }) => {
  const history = useHistory();
  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 8, marginTop: 8 }}>
      <CustomPrimaryButton
        label="Continue"
        disabled={!isFormValid}
        onClick={handleRegister}
        additionalStyles={{ height: 44, fontSize: 16 }}
      />
      <RedirectInfo
        text="Already have an account?"
        redirectText="Log In"
        redirectHandler={() => history.push("/login")}
      />
      <p style={{ fontSize: 11, color: "var(--text-muted)", marginTop: 4 }}>
        By registering, you agree to our Terms of Service and Privacy Policy.
      </p>
    </div>
  );
};

export default RegisterPageFooter;
