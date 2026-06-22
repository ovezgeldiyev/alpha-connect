import React from "react";
import styles from "../auth.module.scss";
import { FormField } from "@/components/form-field/form-field";
import { Link, useNavigate } from "react-router-dom";
import { PassField } from "@/components/pass-field/pass-field";
import { CustomButton } from "@/components/custom-button/custom-button";
import google from "@/assets/images/icons/google.svg";

const SignUp = () => {
  const navigate = useNavigate();

  return (
    <form className={styles["form"]}>
      <div className={styles["form__title"]}>
        <h3 className="sm">Create your account</h3>
        <p className="big">
          Already have an account? <Link to="/auth/">Sign In</Link>
        </p>
      </div>
      <a href="#" className={styles["form__google"]}>
        <span>
          <img src={google} alt="google" />
        </span>
        Continue with Google
      </a>
      <div className={styles["form__divider"]}>
        <p>OR</p>
      </div>
      <div className={styles["form__col"]}>
        <div className={styles["form__input"]}>
          <FormField
            type="email"
            label={"Email"}
            placeholder={"Enter your email address"}
          />
        </div>
        <div className={styles["form__input"]}>
          <PassField
            type="password"
            label={"Password"}
            placeholder={"Password"}
          />
        </div>
        <div className={styles["form__input"]}>
          <PassField
            type="password"
            label={"Confirm Password"}
            placeholder={"Password"}
          />
        </div>
        <div className={styles["form__input"]}>
          <FormField
            type="text"
            label={"License Access Token"}
            placeholder={"Enter your license access token"}
          />
        </div>
      </div>
      <div className={styles["form__foot"]}>
        <CustomButton
          title="Sign Up"
          styleType="primary"
          onClick={() => navigate("/auth/email-verification/")}
        />
        <p>
          By creating an account, you agree to the terms of service and privacy
          policy
        </p>
      </div>
    </form>
  );
};

export default SignUp;
