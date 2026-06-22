import React from "react";
import styles from "../auth.module.scss";
import { FormField } from "@/components/form-field/form-field";
import { PassField } from "@/components/pass-field/pass-field";
import { CustomButton } from "@/components/custom-button/custom-button";
import { Link, useNavigate } from "react-router-dom";
import google from "@/assets/images/icons/google.svg";

const SignIn = () => {
  const navigate = useNavigate();
  return (
    <form className={styles["form"]}>
      <div className={styles["form__title"]}>
        <h3 className="sm">Welcome back</h3>
        <p className="big">
          First time here? <Link to="/auth/sign-up">Sign Up</Link>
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
          <FormField type="email" label={"Email"} placeholder={"Enter your email address"}/>
        </div>
        <div className={styles["form__input"]}>
          <PassField type="password" label={"Password"} placeholder={"Password"}/>
        </div>
      </div>
      <div className={styles["form__foot"]}>
        <CustomButton
          title="Login"
          styleType="primary"
          onClick={() => navigate("/company-profile/")}
        />
        <p>
          Forgot Password? <Link to="/auth/forgot-password">Reset</Link>
        </p>
      </div>
    </form>
  );
};

export default SignIn;
